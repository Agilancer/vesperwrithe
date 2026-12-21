// The great men of the garrison (the Vowblade Knight, the Vesperguard, the Knellwarden, the Twin Regent, the Pestwarden),
// painted in the Iron Garrison's own hand (tools/art/foes/_recast_garrison.mjs): plate cut into flat planes with one lit
// ridge, a lit lip on every lame and a seam under it, one light from the upper left, the far limbs two steps down. They
// stand a head and more over Straker, so their plates are authored at their own size (`L`; `XL` for the Regent and `XXL`
// for the Pestwarden, widened along each plate's broad plane, their poleyns drawn at their own width), and the limbs are
// cut to each bone's own length (`limb`), never the small men's grids enlarged.
//
// champion(spec) returns the plate rig's cfg.skin (tools/art/foes/_plate.mjs): the rig solves the skeleton and lays the
// parts in order, seamed in ink; this paints the arms, legs, breast, gorget and helm, and its post(L) runs on every part
// (the kind's own hooks, its cloth and its weapon too): the kind's old inks are carried onto the master ramps step for
// step, lone pixels are taken out, then rim().
// spec: { size: 'L' | 'XL' | 'XXL', metal (seven tones, METAL), cloth (the dye), gilt (the trim's ramp, gold if left
// out), joint (the couters', poleyns' and sabatons' metal, the plate's if left out), map [[old ramp, new ramp], ...],
// keep [ramps lit by rim but not moved], trim (a gilt lip on the cop's last lame), emblem (rows on the breast, at [x, y]
// from the neck), lift (how far a dark metal's rim climbs) }. crescent() is the solid banded light a blade leaves.
import { INK, PHOBOS as P, ENV, FOES_GARRISON as FG } from '../palette.mjs';
import { stamp, fit, rim } from './_recast_garrison.mjs';

const r = Math.round;
const pt = (a, x, y) => [a[0] + x, a[1] + y];
const widthOf = (m) => Math.max(...m.map((l) => l.length));
// a plate widened along its broad plane: n more columns of the body tone where it runs widest, the lit ridge, the
// edges and every lip left as drawn
function widen(m, n, at) {
  const w = widthOf(m), c = at ?? Math.floor(w * 0.62);
  return m.map((row) => (row.length > c && row[c] !== '.' ? row.slice(0, c) + row[c].repeat(n) + row.slice(c) : row.length > c ? row.slice(0, c) + '.'.repeat(n) + row.slice(c) : row));
}

// ------------------------------------------------------------------------------------------------ the plates (L)
// One light, upper left. Every plate is cut into flat planes: a lit plane, a one-pixel ridge, a shadow plane and the
// darkest step only on its shadow edge; every lame has a lit lip and a one-pixel seam under it; no single pixel stands
// alone. Columns run from the lit side to the shadow side, rows from the upper joint down; 1 to 6 the metal, g h i j
// the trim. The limbs are cut to the bone's own length (`limb`), so no seam is doubled or dropped by resampling.
function planes(w, at = 0.42) {
  if (w <= 3) return '5'.repeat(w - 1) + '2';
  const a = Math.max(1, Math.round(w * (w >= 12 ? at - 0.1 : at))), m = w >= 12 ? a + Math.round(w * 0.24) : a, out = [];
  for (let i = 0; i < w; i++) out.push(i === 0 ? 4 : i < a ? 5 : i === a ? 6 : i === w - 1 ? 1 : i === w - 2 ? 2 : i <= m ? 4 : 3);
  return out.join('');
}
const lip = (row) => row.replace(/[1-5]/g, (c) => String(Math.min(6, +c + 1)));
const seam = (row) => row.replace(/[1-6]/g, (c, i) => (+c >= 4 && i < row.length / 2 ? '2' : '1'));
const inset = (row, l, r2 = l) => '.'.repeat(l) + row.slice(l, row.length - r2) + '.'.repeat(r2);
// a limb's plate for a bone n px long and w across
function limb(kind, w, n) {
  n = Math.max(3, n); const rows = [], body = planes(w);
  for (let j = 0; j < n; j++) {
    const end = n - 1 - j;
    if (kind === 'upper') {   // the rerebrace: lames down the arm, the last tucked under the couter
      const m = j % 4; let row = m === 0 ? lip(body) : m === 3 ? seam(body) : body;
      rows.push(end < 2 || j === 0 ? inset(row, 1) : row);
    } else if (kind === 'vambrace') {   // one plate tapering to the wrist, a flared cuff at the hand
      if (end === 1) rows.push('h'.repeat(Math.max(1, Math.round(w * 0.42))) + 'g'.repeat(w - Math.max(1, Math.round(w * 0.42))));
      else if (end === 0) rows.push(inset('g'.repeat(w), 1));
      else if (end === 2) rows.push(inset(seam(body), 1));
      else { const t = Math.floor((j / Math.max(1, n - 3)) * 2); rows.push(j === 0 ? inset(lip(planes(w - 2 * t)), t) : inset(planes(w - 2 * t), t)); }
    } else if (kind === 'thigh') {   // the cuisse: two lames at the hip, then one long plane, its lower lip under the knee
      const f = j / n, l = f > 0.8 ? 1 : 0, rr = f > 0.88 ? Math.max(1, Math.round(w * 0.16)) : f > 0.66 ? 1 : 0, row = l || rr ? inset(planes(w - l - rr), 0, 0) : body;
      const cut = (q) => (l || rr ? '.'.repeat(l) + q.slice(0, w - l - rr) + '.'.repeat(rr) : q);
      if (j === 0 || j === 3) rows.push(lip(body)); else if (j === 2 || j === 5) rows.push(seam(body));
      else if (end === 0) rows.push(cut(seam(row))); else rows.push(j < 6 ? body : cut(row));
    } else if (kind === 'shin') {   // the greave: two planes about a ridge down the front of the shin, narrowing to the ankle
      // insets from the back (the calf side, columns from the left) and the front, along the shin
      const f = j / n, big = w >= 12, l = f < 0.14 ? 1 : f < 0.5 ? 0 : f < 0.72 ? 1 : big ? 3 : 2;
      const rr = f < 0.5 ? (f < 0.14 ? 1 : 0) : Math.max(1, Math.round(w * (f > 0.78 ? 0.24 : 0.12)));
      const cw = w - l - rr, row = '.'.repeat(l) + planes(cw, 0.5) + '.'.repeat(rr);
      rows.push(j === 0 ? lip(row) : end === 0 ? seam(row) : row);
    }
  }
  return rows;
}
const L = {
  // breast and back: the lit plane high on the back shoulder, cut from the shadow plane by one ridge running down to
  // the front of the waist; the plackart's lip, the waist seam and three fauld lames, each lit along its roll
  cuirass: [
    '...234444444443322....',
    '..23455555555544332...',
    '.2345555555555443322..',
    '..234555555555443322..',
    '.23455555555554333222.',
    '.234555555555643332221',
    '2345555555556433332221',
    '234555555556433333222.',
    '23455555556433333222..',
    '2345555556433333222...',
    '123455556433332222....',
    '.12345564333322221....',
    '.11222222222221111....',
    '..1111111111111111....',
    '..23455555444433221...',
    '..12333333333322111...',
    '..1111111111111111....',
    '..23455555444433221...',
    '..12333333333322111...',
    '..1111111111111111....',
    '...2345554443332211...',
    '...1233333332221111...',
    '....11111111111111....',
  ],
  gorget: ['...2444442..', '..245555432.', '.1111111111.', '.2455554332.', '.1111111111.'],
  // the couter: a small cop on the point of the elbow, its fan behind
  elbow: ['..3443..', '.345543.', '23455432', '12344321', '.112211.'],
  // the poleyn: a pointed cop over the knee with a wing to each side
  knee: ['....3443....', '...345543...', '.234555543..', '23455555432.', '123444433321', '.1111111111.', '..12333321..', '...111111...'],
  // a sabaton of three lames over the instep, lifted off the floor by its lit sole edge
  sabaton: ['.234432......', '.2455432.....', '.111111112...', '.24555433....', '.11111111111.', '1245554433321', '.111111111111'],
  tip: ['..2343..', '..24543.', '..23455.', '..111111', '...12454', '....1234', '.....111'],
  // the near pauldron: a dome cut in two planes and three lames, the lowest lipped (trim where the kind is trimmed)
  cop: [
    '......2444442......',
    '....24555555432....',
    '...2455555554332...',
    '..245555555543322..',
    '.24555555554333221.',
    '2455555555433332211',
    '1111111111111111111',
    '.255555544333322211',
    '.111111111111111111',
    '..2555554433332211.',
    '..1111111111111111.',
    '...hhiiiihhhhggggg.',
    '....1111111111111..',
  ],
  // the far one, mostly hidden: its dome and one lame past the neck
  guard: ['...345543..', '..45555432.', '.355544332.', '24444333221', '11111111111', '2455443321.', '111111111..'],
  // a sword belt, its trim buckle forward
  belt: ['mmnnnoonnmhiihmmnno', 'mnnooonnnmhiihnnono', 'mmnnnmmmmmgggmmnnmm', '.kkkkkkkkkkkkkkkkk.'],
};
// limb widths across the bone, L and XL
const WIDE = { L: { upper: 10, vambrace: 9, thigh: 11, shin: 10 }, XL: { upper: 14, vambrace: 12, thigh: 15, shin: 14 }, XXL: { upper: 17, vambrace: 14, thigh: 18, shin: 16 } };
const XL = {};
for (const [k, m] of Object.entries(L)) XL[k] = k === 'belt' ? widen(m, 6, 12) : k === 'cuirass' ? widen(m, 5, 9) : k === 'cop' ? widen(m, 4, 8) : ['sabaton', 'tip'].includes(k) ? widen(m, 3, 6) : widen(m, Math.round(widthOf(m) * 0.38));
XL.knee = ['......3443......', '.....345543.....', '...23455554321..', '.2345555555433..', '234555555543332.', '1234455544332211', '.11223344332111.', '...1122222111...', '.....111111.....'];
XL.cuirass = XL.cuirass.flatMap((row, j) => (j < 12 && j % 2 ? [row, row] : [row]));   // a taller breast for the Regent's long trunk
// the Pestwarden's, a head over the Regent: each plate widened again along its broad plane
const XXL = {};
for (const [k, m] of Object.entries(XL)) XXL[k] = k === 'belt' ? widen(m, 4, 14) : widen(m, Math.max(1, Math.round(widthOf(m) * 0.16)));
XXL.knee = ['.......34443.......', '......3455543......', '....234555554321...', '..23455555555433...', '.2345555555554333..', '234555555555433322.', '123445555554433221.', '.1122334444332211..', '...11222333222111..', '......1111111......'];
XXL.cuirass = XXL.cuirass.flatMap((row, j) => (j > 2 && j < 24 && j % 4 === 1 ? [row, row] : [row]));

// ------------------------------------------------------------------------------------------------ the inks
// every great man his own harness: seven tones each, dark to lit, all off the master ramps
export const METAL = {
  iron: P.plate,
  // the darker men: blued black steel that still takes the moonlit rim two steps up
  blued: [P.black[1], P.black[2], P.plate[1], P.plate[2], P.plate[3], P.plate[4], P.plate[6]],
  // burnished white steel, warm at the crown of each plate
  silver: ENV.marble.slice(1),
  // night-blue enamel
  navy: FG.black,
  // bell metal
  bronze: ENV.bronze,
  // gilt plate: the body of each plate the deep gold, the bright tones kept for ridges and lips
  gild: [ENV.bronze[1], ENV.bronze[2], ENV.gold[1], ENV.gold[2], ENV.gold[3], ENV.gold[4], ENV.gold[5]],
  // white steel for the silver men: the marble's cold greys under a warm crown
  silverD: [ENV.marble[1], ENV.marble[3], ENV.marble[4], ENV.marble[5], ENV.marble[6], ENV.marble[7], P.bone[5]],
  // frost-bitten steel, ice in its seams
  rime: ENV.ice,
  // fire-blackened iron, the forge's red still in its edges
  char: [P.char[0], P.char[1], P.char[2], P.char[3], P.char[4], P.char[5], P.ember[5]],
  // grave-green steel, the barrow's damp in it
  grave: [P.grave[0], P.grave[1], P.grave[2], P.grave[3], P.grave[4], P.grave[5], P.bone[4]],
  // tarnished copper gone green at the edges
  copper: [FG.copper[0], FG.copper[1], FG.copper[2], FG.copper[3], FG.copper[4], FG.copper[5], ENV.gold[5]],
  // storm-blued steel
  storm: [P.storm[0], P.storm[1], P.storm[2], P.storm[3], P.storm[4], P.storm[5], P.plate[6]],
  // blue enamel over the plate, its lit planes still blue
  enamel: [P.royal[0], FG.nightblue[1], FG.nightblue[2], FG.nightblue[3], P.royal[3], P.royal[4], P.royal[5]],
  // electrum: a pale gilt, more silver in it than the Banner Knights' gold
  // plague-green: grave steel rising to a sickly yellow
  plague: [P.grave[1], P.grave[2], P.grave[3], P.grave[4], P.grave[5], FG.moss[3], FG.moss[4]],
  electrum: [ENV.bronze[1], ENV.bronze[2], ENV.bronze[3], ENV.bronze[4], ENV.bronze[5], ENV.bronze[6], ENV.gold[5]],
};
// dyes the great men wear that the master ramps hold only in part
export const DYE = {
  oxblood: [P.blood[0], P.blood[1], P.blood[2], P.blood[3], ENV.carpet[4]],
  plum: FG.rose.slice(0, 5),
};
function inksOf(spec, far, metal = spec.metal, drop = 2) {
  const cloth = spec.cloth, gold = spec.gilt || ENV.gold.slice(1), hide = P.leather.slice(1), map = { k: INK };
  // the far limbs two steps down their ramps, so a stride reads as two legs
  const set = (keys, ramp) => [...keys].forEach((c, i) => { map[c] = ramp[Math.max(0, Math.min(ramp.length - 1, i - (far ? drop : 0)))]; });
  set('0123456', metal); set('abcdef', cloth); set('ghij', gold); set('mno', hide);
  return map;
}
// a lone pixel among four of one other tone takes theirs (the art bible: no single-pixel noise)
function despeckle(L, spare) {
  const w = L.w, h = L.h, d = L.d, src = new Uint32Array(d);
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
    const c = src[y * w + x]; if (!(c >>> 24) || spare.has(c)) continue;
    const n = [src[y * w + x - 1], src[y * w + x + 1], src[(y - 1) * w + x], src[(y + 1) * w + x]].filter((q) => q >>> 24);
    if (n.length >= 3 && n.every((q) => q === n[0]) && n[0] !== c) d[y * w + x] = n[0];
  }
}
// a limb's plate fitted along its bone, cut to the bone's length, its lit plane turned to the light (upper left)
const LIMBS = new Map();
function fitLimb(Lr, size, kind, a, b, map) {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy); if (d < 1) return;
  const flip = dx / d - dy / d > 0.15, n = Math.max(3, Math.round(d)), key = size + kind + n + flip;
  if (!LIMBS.has(key)) { const m = limb(kind, WIDE[size][kind], n); LIMBS.set(key, flip ? m.map((row) => [...row].reverse().join('')) : m); }
  fit(Lr, LIMBS.get(key), a, b, map);
}
// a grid turned a clean quarter (rows become columns): the pauldron riding an arm raised level or above, or lying
const turn = (m) => { const w = widthOf(m); return Array.from({ length: w }, (_, i) => m.map((row) => row[i] || '.').join('')); };
const mirror = (m) => m.map((row) => [...row.padEnd(widthOf(m), '.')].reverse().join(''));

export function champion(spec) {
  const size = spec.size === 'XXL' || spec.size === 'XL' ? spec.size : 'L', M = { L, XL, XXL }[size], lift = spec.lift ?? 0, gilt = spec.gilt || ENV.gold.slice(1);
  const main = inksOf(spec, false), dim = inksOf(spec, true), shade = {};
  // the joints (couters, poleyns, sabatons) in their own metal where the kind has one: enamel plate on steel joints
  const jm = spec.joint ? inksOf(spec, false, spec.joint) : main, jd = inksOf(spec, true, spec.joint || spec.metal, 1);
  for (const c of Object.keys(main)) shade[c] = spec.metal[1];
  if (!spec.trim) for (const m of [main, dim, jd]) { m.h = m.i = spec.metal[4]; m.g = spec.metal[2]; }
  // the old inks, carried onto the garrison's ramps step for step (a five-tone ramp onto a seven spreads its steps)
  const MOVE = new Map();
  for (const [from, to] of spec.map) from.forEach((c, i) => { if (!MOVE.has(c)) MOVE.set(c, to[Math.round(i * (to.length - 1) / Math.max(1, from.length - 1))]); });
  const RAMPS = [spec.metal, spec.cloth, gilt, P.leather, ...(spec.joint ? [spec.joint] : []), ...spec.map.map(([, to]) => to), ...(spec.keep || [])];
  const spare = new Set([INK, ...(spec.keep || []).flat()]);
  const post = (Lr) => {
    const d = Lr.d; for (let i = 0; i < d.length; i++) { const c = d[i]; if (c >>> 24) { const n = MOVE.get(c); if (n !== undefined) d[i] = n; } }
    despeckle(Lr, spare);
    rim(Lr, RAMPS, lift);
  };
  return (F, g, p, T, ctx) => {
    const lying = Math.abs(p.lean || 0) > 50;
    function leg(Lr, l, far) {
      const root = T(l.root), knee = T(l.knee), ankle = T(l.ankle), m = far ? dim : main, j = far ? jd : jm;
      if (!far && !lying) { fitLimb(Lr, size, 'thigh', pt(root, 1, 1), pt(knee, 1, 1), shade); fitLimb(Lr, size, 'shin', pt(knee, -1, 0), pt(ankle, -1, 0), shade); }
      fitLimb(Lr, size, 'thigh', root, knee, m); fitLimb(Lr, size, 'shin', knee, ankle, m);
      stamp(Lr, knee, M.knee, -Math.floor(widthOf(M.knee) * 0.45), -4, j);
      if (lying) fit(Lr, M.sabaton, pt(ankle, -2, 1), pt(ankle, 2, -12), j);
      else if (l.pitch > 14) stamp(Lr, ankle, M.tip, -3, -3, j);
      else stamp(Lr, ankle, M.sabaton, -4, -3, j);
    }
    function chest(Lr) {
      const neck = T(g.neck), hip = T(g.hip), d = Math.hypot(neck[0] - hip[0], neck[1] - hip[1]) || 1, lean = Math.atan2(neck[0] - hip[0], hip[1] - neck[1]);
      // the breast runs up to the shoulder line, over the top of the spine, and the gorget tucks under the helm's rim
      const up = (q, n) => [q[0] + ((neck[0] - hip[0]) / d) * n, q[1] + ((neck[1] - hip[1]) / d) * n];
      fit(Lr, M.cuirass, up(pt(neck, 2, -1), 3), pt(hip, 2, 1), dim, 0.52);
      fit(Lr, M.cuirass, up(pt(neck, 0, -1), 3), pt(hip, 0, 1), main, 0.52);
      if (!lying) {
        const b = M.belt, bw = widthOf(b), gw = widthOf(M.gorget);
        stamp(Lr, pt(hip, r(Math.sin(lean) * -3), -4), b, -Math.floor(bw * 0.52), 0, main);
        if (spec.emblem) stamp(Lr, neck, spec.emblem.g, spec.emblem.at[0], spec.emblem.at[1], main);
        stamp(Lr, up(neck, 3), M.gorget, -Math.floor(gw * 0.5), -1, main);
        // the far shoulder's guard shows over the front of the breast, where the old harness carried it
        if (g.armF) { const s2 = T(g.armF.sh); stamp(Lr, pt(s2, 1, 1), M.guard, -3, -Math.floor(M.guard.length * 0.6), dim); }
      }
    }
    // the near pauldron's drawing for where the arm is: hanging, raised level or above (a clean quarter turn, its lames
    // running along the arm), or the body lying
    const COPS = new Map();
    function copFor(sh, el) {
      const ux = el[0] - sh[0], uy = el[1] - sh[1], raised = lying || uy < Math.hypot(ux, uy) * 0.42;
      if (!raised) return { m: M.cop, x: -Math.floor(widthOf(M.cop) * 0.6), y: -Math.floor(M.cop.length * 0.36) };
      const back = ux < -2 && !lying, key = back ? 'b' : 'f';
      if (!COPS.has(key)) { const q = turn(M.cop); COPS.set(key, back ? mirror(q) : q); }
      const m = COPS.get(key), w = widthOf(m);
      return { m, x: back ? -Math.floor(w * 0.66) : -Math.floor(w * 0.34), y: -Math.floor(m.length * 0.6) };
    }
    function arm(Lr, j, far) {
      if (!j) return;
      const sh = T(j.sh), el = T(j.el), hand = T(j.hand), m = far ? dim : main;
      if (!far && !lying) { fitLimb(Lr, size, 'upper', pt(sh, 0, 1), pt(el, 0, 1), shade); fitLimb(Lr, size, 'vambrace', pt(el, 0, 1), pt(hand, 0, 1), shade); }
      fitLimb(Lr, size, 'upper', sh, el, m); fitLimb(Lr, size, 'vambrace', el, hand, m);
      stamp(Lr, el, M.elbow, -Math.floor(widthOf(M.elbow) * 0.45), -2, far ? jd : jm);
      const shape = far ? p.hf : p.hn;
      if (shape !== 'none') { const dd = Math.hypot(hand[0] - el[0], hand[1] - el[1]) || 1; ctx.R.stampHand(Lr, hand, [(hand[0] - el[0]) / dd, (hand[1] - el[1]) / dd], shape || 'fist', far); }
      if (far) return;   // the far shoulder is the breast's (chest above)
      const joint = pt(sh, -2, 1), c = copFor(sh, el);
      if (!lying) stamp(Lr, joint, c.m, c.x, c.y + 1, shade);
      stamp(Lr, joint, c.m, c.x, c.y, m);
    }
    function head(Lr) { const h = ctx.head; if (h) Lr.blit(ctx.him, h.x, h.y); }
    return { crest: true, sep: INK, post, back() {}, leg, chest, arm, head, neck: T(g.neck), near: T(g.armN.sh) };
  };
}

// The light a blade leaves: a crescent about the fist, full against the blade and thinning to the point's own path at
// its tail; hard bands and one dithered step at the tail (the Regent's, in tools/art/foes/regents.mjs). ramp: five tones.
export function crescent(layer, fan, T, R) {
  const c = T(fan.c), { a0, a1, r0, r1 } = fan, ccw = a1 < a0, tau = Math.PI * 2;
  for (let y = Math.floor(c[1] - r1 - 1); y <= Math.ceil(c[1] + r1 + 1); y++) for (let x = Math.floor(c[0] - r1 - 1); x <= Math.ceil(c[0] + r1 + 1); x++) {
    const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1], rr = Math.hypot(dx, dy); if (rr > r1) continue;
    let an = Math.atan2(dy, dx);
    if (ccw) { while (an > a0) an -= tau; while (an < a0 - tau) an += tau; } else { while (an < a0) an += tau; while (an > a0 + tau) an -= tau; }
    const t = (an - a0) / (a1 - a0); if (t < 0 || t > 1) continue;
    const rin = r1 - (r1 - r0) * t ** 1.6; if (rr < rin) continue;
    const dd = (rr - rin) / Math.max(1, r1 - rin), edge = r1 - rr;
    let tone;
    if (edge < 1.6) tone = t > 0.5 ? 4 : t > 0.22 ? 3 : 2;
    else if (t > 0.9) tone = dd > 0.25 ? 4 : 3;
    else if (t > 0.74) tone = 3;
    else if (edge < 4.2 && t > 0.3) tone = 2;
    else if (t > 0.5) tone = dd > 0.45 ? 2 : 1;
    else if (t > 0.26) tone = (x + y) & 1 ? 1 : dd > 0.5 ? 1 : 0;
    else tone = ((x + y) & 1) && t > 0.12 ? 0 : -1;
    if (tone >= 0) layer.px(x, y, R[tone]);
  }
}

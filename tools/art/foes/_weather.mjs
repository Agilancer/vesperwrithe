// The High Wind's weather, second pass (20 December 2026): the cloud jelly and the dust devil, drawn with the craft
// (_craft.mjs) on the rigs and clips sky.mjs already had. Painted through the elements' Pen (k.part gives the layer
// k.L; k.P maps a world point, x forward, y down, the floor on y = 0, to the frame). Clips, timing, hit frames, boxes and
// the jelly's fire mark (where the game drops its bolt from) are unchanged; pose words not in the old painters (suck,
// burst, torn, rain, lean) are this file's own.
import { clamp, lerp } from './_wild.mjs';
import { FOES_ELEMENTS as E, ENV, INK } from '../palette.mjs';
import { model, shape, taper, trace, stamp, despeckle, turn, union, minus, meet } from './_craft.mjs';

const JE = E.jelly, SM = E.storm, BO = E.bolt, GA = E.gale, CRM = E.cream, WD = ENV.wood, ST = ENV.stone;
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
const R0 = (q) => [Math.round(q[0]), Math.round(q[1])];
const S = (t) => Math.sin(t * Math.PI * 2);
const each = (L, m, f) => { for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (m.a(x, y)) f(x, y); };

// ------------------------------------------------------------------------------------------------ Cloud Jelly
// A jellyfish of storm cloud: its bell a heaped cumulus (three billows lit on their crowns, each tucked under the next
// with a shade, a flat dark base where it sits on the air), a scalloped margin of lappets, three frilled oral arms like
// curtains of rain under it, and six long filaments that trail its pulse a beat behind. It pulses as it drifts. To strike
// it charges: forks of lightning kindle inside the bell and grow, the filaments' tips spark, then all the filaments draw
// down straight and lit; on the discharge the bell clenches and the light goes out of it (the bolt is the game's, from
// the fire mark 6 px under its middle). Dying, it over-charges, then tears and rains itself out. Pose: y (height of the
// middle over the frame's foot), ph (the drift's phase), pu (the bell's swell), chg (the charge), torn (dying)
function forks(k, c, lvl, seed) {
  // a few jagged forks from the bell's heart outward: more and brighter as the charge grows; each step 2 px or more
  const L = k.L, T = (q) => k.P(q), n = lvl < 0.6 ? 1 : lvl < 0.95 ? 2 : 3, core = lvl >= 0.95 ? BO[2] : BO[1];
  for (let j = 0; j < n; j++) {
    const a0 = [-150, -30, 200][j] + seed * 20, pts = [add(c, [0, 1])]; let q = pts[0], a = a0;
    for (let s = 0; s < 3; s++) { a += ((s + j + seed) % 2 ? 35 : -30); q = add(q, [Math.cos((a * Math.PI) / 180) * (2.6 + lvl), Math.sin((a * Math.PI) / 180) * 1.6]); pts.push(q); }
    trace(L, pts.map(T), core);
    if (lvl > 0.75) trace(L, pts.map((p) => T(add(p, [0, 1]))), BO[1]);
  }
}
export function jellyDraw(k, p) {
  const c = [0, -(p.y ?? 36)], ph = p.ph || 0, chg = p.chg || 0, pu = p.pu || 0, torn = p.torn || 0, T = (q) => k.P(q);
  const sq = p.sq || 0, sp = p.sp ?? 1, spp = p.spp ?? sp;   // the squeeze (the bell clenched narrow and tall); the threads' spread at the root and, a frame late, at the tip
  const w = (10.5 + pu * 0.7 - sq) * (1 + torn * 0.12), h = (12.5 - pu * 0.6 + sq * 1.6) * (1 - torn * 0.4), base = 3.4 + torn * 2.5;
  const prev = ph - 0.25;   // the filaments follow the pulse a quarter of a beat behind
  const straight = chg >= 1.15 || p.fired ? 1 : 0;
  // the filaments: six fine threads from under the margin, each with its own sway; the far three a step darker
  const thread = (j, far) => (L) => {
    const x0 = -w * 0.78 + j * (w * 1.56 / 5), b = add(c, [x0 * sp, base + 0.6]), len = (21 + ((j * 7) % 5) * 1.6) * (1 - torn * 0.25), pts = [];
    for (let i = 0; i <= 8; i++) { const t = i / 8, sw = straight ? 0 : S(prev + j * 0.17 - t * 0.55) * 2.4 * t + (torn ? S(j * 0.3 + t) * 3 * t : 0); pts.push(T(add(b, [sw + (j - 2.5) * t * 0.5 * (1 - straight) + x0 * (spp - sp) * t, t * len]))); }
    trace(L, pts.slice(0, 3), far ? SM[2] : JE[2]);
    trace(L, pts.slice(2), far ? SM[2] : (j & 1 ? JE[2] : JE[3]));
    if (!far) trace(L, [add(pts[0], [1, 0]), add(pts[1], [1, 0])], JE[1]);   // the root a pixel thicker on its shade side
    // the charge kindling at the tips, then running up the drawn-down threads
    if (chg > 0.35 && !far) { const q = R0(pts[8]); stamp(L, chg > 0.75 ? ['bb', 'bB'] : ['b', 'b'], { b: BO[1], B: BO[2] }, q, [0, 1]); }
    if (straight && !far && !p.fired) trace(L, pts.slice(4, 8), BO[1]);
    if (p.fired && !far) stamp(L, ['B', 'b'], { b: BO[1], B: BO[2] }, R0(pts[8]), [0, 1]);
  };
  k.part(() => { for (const j of [1, 3, 5]) thread(j, true)(k.L); });
  // the oral arms: three frilled curtains under the bell, darker, with streaks of rain down them
  k.part(() => {
    const L = k.L;
    for (const [j, x0] of [[0, -2.6], [1, 2.8]]) {
      const x = x0 * sp;
      const len = (9 + j * 1.5) * (1 - torn * 0.3), spine = [];
      for (let i = 0; i <= 4; i++) { const t = i / 4, sw = straight ? 0 : S(prev + j * 0.3 - t * 0.4) * 1.8 * t; spine.push([x + sw, c[1] + base + t * len, (1.0 + Math.sin(t * Math.PI) * 1.0 + (i & 1) * 0.5) * (1 - torn * 0.2)]); }
      const m = shape(L, taper(spine).map(T), false);
      model(L, m, SM, { depth: 0.5, lo: 2, hi: 4, blur: 0, rim: 1, amb: 0.3 });
      trace(L, spine.slice(1).map((q) => T([q[0] - 0.3, q[1]])), SM[2], { only: (x2, y2) => m.a(x2, y2) && m.a(x2 - 1, y2) && m.a(x2 + 1, y2) });
    }
  }, { sep: SM[0] });
  k.part(() => { for (const j of [0, 2, 4]) thread(j, false)(k.L); });
  // the bell: a heaped cumulus
  k.part(() => {
    const L = k.L, cx = c[0], cy = c[1];
    const pts = [[w, base - 0.4], [w * 1.03, 0.2], [w * 0.95, -h * 0.32], [w * 0.8, -h * 0.55], [w * 0.6, -h * 0.57], [w * 0.42, -h * 0.86], [w * 0.08, -h * 1.0], [-w * 0.28, -h * 0.93], [-w * 0.48, -h * 0.66], [-w * 0.74, -h * 0.64], [-w * 0.96, -h * 0.36], [-w * 1.04, 0.2], [-w, base - 0.4],
      [-w * 0.84, base + 1.3], [-w * 0.66, base + 0.1], [-w * 0.46, base + 1.5], [-w * 0.26, base + 0.2], [-w * 0.06, base + 1.6], [w * 0.14, base + 0.2], [w * 0.34, base + 1.5], [w * 0.54, base + 0.1], [w * 0.74, base + 1.4], [w * 0.9, base + 0.3]]
      .map(([x, y]) => [x + (torn ? Math.sin(y * 0.9 + x) * torn * 1.4 : 0), y * (torn ? (y < 0 ? 0.8 : 1) : 1)]);
    const m = shape(L, pts.map(([x, y]) => T([cx + x, cy + y])));
    const baseRow = Math.round(T([0, cy + 1.4])[1]), glowing = chg >= 0.95 ? 1 : 0;
    model(L, m, JE, { depth: 0.85, lo: 1, hi: 3, gamma: 1.1, blur: 1, rim: 1, rimW: 1.2,
      fn: (x, y, s) => (y >= baseRow ? { c: glowing && y < baseRow + 3 ? BO[0] : SM[clamp(Math.round(s) + (y > baseRow + 1 ? 1 : 0), 1, 3)] } : s) });
    // the margin: the lappets a step lighter where the light comes through them
    for (let y = baseRow + 1; y < L.h; y++) for (let x = 0; x < L.w; x++) if (m.a(x, y) && !m.a(x, y + 1) && ((x >> 1) & 1)) L.px(x, y, glowing ? BO[1] : JE[2]);
    despeckle(L, { keep: (cc) => cc === BO[0] });
    k.mark('fire', add(c, [0, 6]));
  }, { sep: SM[0] });
  // the billows heaped on it: the crown behind, the two flanks before it, each its own lit dome, the one in front laying
  // a shade line on the one behind
  const billow = (bx, by, rx, ry, j) => () => {
    const L = k.L, sag = torn * ry * 0.5, pts = [];
    for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2, wob = 1 + 0.07 * Math.sin(a * 3 + j * 2); pts.push(T([c[0] + bx + Math.sin(a) * rx * wob, c[1] + by + sag - Math.cos(a) * ry * wob * (Math.cos(a) < 0 ? 0.7 : 1)])); }
    const m = shape(L, pts);
    model(L, m, JE, { depth: 0.9, lo: 1, hi: 3, gamma: 1.05, blur: 1, rim: 1, rimW: 1.2, core: 0.35 });
  };
  k.part(billow(w * 0.04, -h * 0.62, w * 0.5, h * 0.4, 0), { sep: JE[0] });
  k.part(billow(-w * 0.52, -h * 0.34, w * 0.44, h * 0.34, 1), { sep: JE[1], sepAll: true });
  k.part(billow(w * 0.56, -h * 0.3, w * 0.42, h * 0.32, 2), { sep: JE[1], sepAll: true });
  // the charge: forks inside the bell, growing with it; spent, an afterglow
  if (chg > 0.3 || p.fired) k.part(() => {
    if (chg > 0.3) forks(k, [c[0], c[1] - h * 0.38], Math.min(1.2, chg), Math.round(ph * 4));
    if (p.fired) stamp(k.L, ['.bb.', 'bbbb'], { b: SM[3] }, R0(T([c[0], c[1] - h * 0.3])), [2, 1]);
  });
  // rain out of it as it dies
  if (p.rain) k.part(() => { for (let j = 0; j < 7; j++) { const x = -w * 0.8 + j * w * 0.27, y0 = c[1] + base + 3 + ((j * 5) % 7), l = 3 + (j % 3); trace(k.L, [T([x, y0]), T([x - 0.6, y0 + l])], j & 1 ? GA[3] : GA[2]); } });
}
export const jellyAnims = (fr, fade, cycle) => {
  // a beat: it clenches narrow and tall and rises (the threads bunch at the root, their tips a frame behind), opens
  // again, then relaxes wide and flat and sinks
  const dr = [fr(9, { ph: 0, y: 36, sp: 1, spp: 1.12 }), fr(9, { ph: 0.25, sq: 1, y: 37, sp: 0.62, spp: 1 }), fr(9, { ph: 0.5, y: 36, sp: 1, spp: 0.62 }), fr(9, { ph: 0.75, pu: 1.6, y: 35, sp: 1.12, spp: 1 })];
  return {
    move: { loop: true, frames: dr }, idle: { loop: true, frames: dr },
    // the forks kindle and grow, the tips spark; the threads draw down lit; it clenches and the light goes out of it
    attack: { hit: 4, frames: [fr(10, { chg: 0.4, ph: 0.2 }), fr(10, { chg: 0.8, ph: 0.4, pu: 1 }), fr(8, { chg: 1, ph: 0.6, pu: 1.5 }), fr(6, { chg: 1.2, ph: 0.7, pu: 2 }), fr(14, { chg: 0, pu: -0.6, ph: 0.9, fired: 1 }), fr(8, { ph: 0, pu: 0.4 })] },
    hurt: { frames: [fr(3, { pu: 2, chg: 0.5 }), fr(6, { pu: -0.3 })] },
    death: { frames: [fr(5, { chg: 1.5, pu: 2 }), ...fade(fr(5, { pu: 2.5, y: 34, torn: 1, rain: 1 }), 4, 6)] },
  };
};

// ------------------------------------------------------------------------------------------------ Dust Devil
// A whirl of grit and old straw off the ramparts, as tall as his shoulder: a funnel on a sinuous, swaying axis, narrow
// where it stands on the flags and flaring at its top, wound with spiral bands of dust (each lit along its upper edge,
// the back of the whirl seen cold and dark through the gaps between them), a churning skirt of dust at its foot, and what
// it has picked up (straw, a leaf, a pebble) going round it, in front of it and behind. It wanders leaning into its way.
// To drag at him it draws in tall and tight, the skirt and the straws sucked to its foot, then flings out wide, a ring of
// dust thrown along the floor; it settles over two frames. Dying, it tears open and falls in, a low drift of dust settling
// on the flags with the straw lying in it. Pose: ph (the spin), wd (width), lean (+ top forward), suck (drawn in),
// burst (flung wide), torn (a hurt: bands broken), down (dying: collapsed onto the floor)
function devilAxis(p) {
  const ph = p.ph || 0, ln = p.lean || 0, sk = p.suck || 0, H = 50 + sk * 4 - (p.down || 0) * 40;
  return { H, x: (t) => S(ph * 0.5 + t * 0.45) * 1.6 * t + ln * Math.pow(t, 1.4) };
}
export function devilDraw(k, p) {
  const ph = p.ph || 0, wd = p.wd || 1, sk = p.suck || 0, bu = p.burst || 0, down = p.down || 0, T = (q) => k.P(q), F = k.F;
  const { H, x: ax } = devilAxis(p);
  const rad = (t) => (1.6 + 13 * Math.pow(t, 1.3) * (1 - sk * 0.28) + (t > 0.86 ? (t - 0.86) * 18 : 0)) * wd;
  // what it carries: [height t, phase, kind] going round at the funnel's radius
  const BITS = [[0.82, 0.05, 'straw'], [0.62, 0.4, 'leaf'], [0.45, 0.75, 'straw'], [0.3, 0.2, 'stone'], [0.9, 0.6, 'straw'], [0.7, 0.9, 'stone']];
  const bit = (front) => () => {
    const L = k.L;
    for (const [t0, a0, kind] of BITS) {
      if (down) continue;
      const a = (a0 + ph * (1.2 - t0 * 0.3)) * Math.PI * 2, f = Math.cos(a) > 0; if (f !== front) continue;
      const t = sk ? t0 * (1 - sk * 0.35) : t0, r = rad(t) * (1 + bu * 0.45) + 2, q = [ax(t) + Math.sin(a) * r, -t * H + Math.cos(a) * 1.5], P0 = R0(T(q)), dx = Math.cos(a) > 0 ? 1 : -1;
      if (kind === 'straw') stamp(L, front ? ['..ab', 'aab.'] : ['..d', 'dd.'], { a: WD[4], b: WD[5], d: WD[2] }, P0, [1, 1], { flip: dx < 0 });
      else if (kind === 'leaf') stamp(L, front ? ['.gG', 'gg.'] : ['dd', 'd.'], { g: E.grem[3], G: E.grem[4], d: E.grem[1] }, P0, [1, 1], { flip: dx < 0 });
      else stamp(L, front ? ['lm', 'mk'] : ['dd'], { l: ST[4], m: ST[3], k: ST[1], d: ST[1] }, P0, [0, 0]);
    }
  };
  k.part(bit(false));
  // the funnel: per pixel, the front and the back of the whirl; spiral bands with air between them
  if (down < 1) k.part(() => {
    const L = k.L, turns = 2.6, nb = 2, fillF = 0.56 - (p.torn ? 0.12 : 0), top = -H;
    const oy = F.oy, ox = F.ox;
    for (let y = Math.floor(oy + top - 6); y <= oy; y++) {
      const t = (oy - y + 0.5) / H; if (t < 0 || t > 1.06) continue;
      const r = rad(Math.min(1, t)) * (t > 1 ? 1 - (t - 1) * 6 : 1), cx = ox + ax(Math.min(1, t));
      for (let x = Math.floor(cx - r - 1); x <= Math.ceil(cx + r + 1); x++) {
        const s = (x + 0.5 - cx) / r; if (Math.abs(s) > 1) continue;
        const th = Math.asin(s), lit = 0.5 + s * 0.35 + (1 - Math.abs(s)) * 0.25;
        let col = 0;
        for (const back of [0, 1]) {   // front surface first; through its gaps, the back of the whirl
          const ang = back ? Math.PI - th : th, hh = ang / (Math.PI * 2) + t * turns - ph, b = ((hh * nb) % 1 + 1) % 1;
          if (b < fillF) {
            const edge = b > fillF - 0.13 ? 1 : b < 0.1 ? -1 : 0;   // the band's upper edge lit, its lower in shade
            if (back) col = GA[clamp((t > 0.5 ? 1 : 0) + (edge > 0 ? 1 : 0), 0, 2)];
            else { const warm = t < 0.7; const R = warm ? CRM : GA, i = clamp(Math.round(1 + lit * 2 + edge), 1, 3); col = R[i]; }
            break;
          }
        }
        if (col) L.px(x, y, col);
      }
    }
    despeckle(L);
  }, { sep: GA[0] });
  k.part(bit(true));
  // the skirt of dust churning at its foot (sucked in, flung out, or all that is left of it)
  k.part(() => {
    const L = k.L, sw = (6 + bu * 13 - sk * 2.5 + down * 12) * (down ? 1 : wd), sh = 4.2 + bu * 1.2 - sk * 1.2 - down * 0.6, n = 7, pts = [[sw + 1, 0.6]];
    for (let i = 0; i <= n; i++) { const u = i / n, x = lerp(sw, -sw, u), bump = 0.6 + 0.4 * Math.abs(Math.sin(u * Math.PI * 3 + ph * Math.PI * 2)); pts.push([x, -sh * Math.sin(Math.max(0.12, u) * Math.PI) ** 0.6 * bump]); }
    pts.push([-sw - 1, 0.6]);
    const m = shape(L, pts.map(T)), floor = Math.round(F.P([0, -0.5])[1]);
    model(L, m, CRM, { floor, depth: 0.5, lo: 1, hi: 3, blur: 1, rim: 1, ao: [2, 0.5] });
    // puffs flung along the floor as it bursts out
    if (bu > 0.3) for (const s of [-1, 1]) for (const [d, hgt] of [[4, 2], [8, 1]]) { const q = R0(T([s * (sw + d * bu), -hgt])); stamp(L, ['.ll', 'mmd'], { l: CRM[3], m: CRM[2], d: CRM[1] }, q, [1, 1], { flip: s < 0 }); }
    if (down) for (const [x, kind] of [[-9, 0], [4, 1], [11, 0]]) stamp(L, kind ? ['gG', '.g'] : ['aab'], { a: WD[3], b: WD[4], g: E.grem[2], G: E.grem[3] }, R0(T([x, -2])), [0, 1]);   // the straw and the leaf it dropped
  }, { sep: CRM[0] });
  // dying: the last of it, motes falling out of the air over the drift
  if (down) k.part(() => { for (const [x, y] of [[-6, -14], [3, -20], [8, -9], [-2, -26], [-10, -7]]) stamp(k.L, ['mm'], { m: CRM[2] }, R0(T([x, y])), [0, 0]); });
}
export const devilAnims = (fr, fade, cycle) => ({
  move: { loop: true, frames: cycle(6, 3, (t) => ({ ph: t, lean: 3 })) }, idle: { loop: true, frames: cycle(6, 4, (t) => ({ ph: t })) },
  // drawn in tall and tight (the skirt sucked to its foot), then flung wide for the drag (hits 2..7), settling over two
  attack: { hit: [2, 3, 4, 5, 6, 7], frames: [fr(4, { ph: 0, wd: 0.9, suck: 0.7 }), fr(4, { ph: 0.5, wd: 0.8, suck: 1 }),
    ...cycle(5, 2, (t) => ({ ph: t, wd: 1.35, burst: 1 })), fr(2, { ph: 0.1, wd: 1.25, burst: 0.6 }), fr(6, { ph: 0.4, wd: 1.08, burst: 0.2 })] },
  hurt: { frames: [fr(3, { ph: 0.5, wd: 0.8, torn: 1, lean: -3 }), fr(4, { ph: 0.7, lean: 1 })] },
  death: { frames: [fr(4, { ph: 0, wd: 1.3, torn: 1, burst: 0.6 }), ...fade(fr(4, { ph: 0.3, down: 1 }), 4, 5)] },
});

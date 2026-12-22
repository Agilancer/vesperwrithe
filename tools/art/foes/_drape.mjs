// Drapery for the sworn armours: plumes, capes, tabards and pennons with real weight, baked into the clips.
//
// Nothing here is posed by hand. Each hanging thing is a chain of points; drape() runs every clip tick by tick (60 a
// second, root motion included), pins each chain to where its anchor really is on the skeleton at that tick, and
// integrates it: gravity, drag against still air, a constant length between points, a spring back toward its rest
// shape for what is stiff (a feather's spine), and the body pushing it out of itself. A looping clip is run until it
// repeats; any other starts from the cloth hanging at rest in its first pose. What each frame keeps is where the
// chain stood, as offsets from its anchor (pose field `sim`), so tools/art/foes/_armiger.mjs paints the cloth exactly
// where the simulation left it: it lags a step, swings past and settles, the way the hero's scarf does at run time.
import { add, sub, len, lerp, clamp } from './_garrison.mjs';

// ---- where each chain is pinned (world space: x forward, y down, feet at 0) and how it behaves
// rest(i, n, z): the offset of point i from the anchor when nothing moves; k: how hard a point is pulled back to it
// (0 hangs free); g gravity px/tick^2; drag the share of its speed it keeps a tick; push: what it may not pass through
export const CHAINS = {
  // a feather plume rooted behind the crown: a stiff spine, soft toward the tip
  plume: {
    anchor: (g, R, D, p, helm) => helm.mt,
    make: (D, z) => { const o = D.plume, n = o.n, seg = o.seg * z, bend = o.bend ?? 0.2, lift = o.lift ?? 2.2; const rest = [[0, 0]]; let a = -Math.PI / 2 - (o.rake ?? 0.55), q = [0, 0];
      for (let i = 1; i < n; i++) { q = [q[0] + Math.cos(a) * seg, q[1] + Math.sin(a) * seg]; rest.push(q); a -= o.soft ? 0.04 : bend * (i < lift ? 0.6 : 1.5); }
      if (o.soft) return { n, seg, rest, k: () => 0.006, g: 0.17, drag: 0.88, vmax: 1.8 };   // a cloth tail (a hood's point, a cap's): it hangs
      return { n, seg, rest, stiff: true, k: (i) => lerp(0.1, 0.03, (i / (n - 1)) ** 0.8), g: 0.05, drag: 0.9, vmax: 1.8 }; },
  },
  // a cape from the back of the collar
  cape: {
    anchor: (g, R) => add(add(g.neck, g.u2, -1.6 * R.k), g.f2, -4.4 * R.k),
    make: (D, z) => { const o = D.cape, n = o.n || 8, seg = (o.len * z) / (n - 1); return { n, seg, rest: Array.from({ length: n }, (_, i) => [-i * seg * 0.22, i * seg * 0.97]), k: (i) => 0.012, g: 0.2, drag: 0.84, vmax: 1.6, push: 'back' }; },
  },
  // the tabard's front panel from the belt
  tabard: {
    anchor: (g, R) => add(add(g.hip, g.u1, g.bt * 0.27), g.f1, 2.6 * R.k),
    make: (D, z) => { const o = D.tabard, n = o.n || 5, seg = (o.len * z) / (n - 1); return { n, seg, rest: Array.from({ length: n }, (_, i) => [i * seg * 0.08, i * seg]), k: () => 0.01, g: 0.2, drag: 0.86, push: 'front' }; },
  },
  // the tabard's back panel
  tail: {
    anchor: (g, R) => add(add(g.hip, g.u1, g.bt * 0.27), g.f1, -4.6 * R.k),
    make: (D, z) => { const o = D.tail, n = o.n || 5, seg = (o.len * z) / (n - 1); return { n, seg, rest: Array.from({ length: n }, (_, i) => [-i * seg * 0.12, i * seg]), k: () => 0.01, g: 0.2, drag: 0.86, push: 'back' }; },
  },
};

// the helm's place in a pose, as the rig sets it: where its grid's corner is, and its crest mount (world space)
export function helmOf(g, R, D, p, HG) {
  const Z = R.Z, q = add(add(g.neck, g.u2, (R.cfg.neck ?? 0.6) * Z), [p.hx || 0, -(p.hy || 0)]);
  const x = Math.round(q[0] - HG.at[0] + (D.hf ?? 2)), y = Math.round(q[1] - HG.at[1]);   // (the helm stands a little forward of the shoulders: D.hf)
  return { q, x, y, mt: [x + HG.mt[0] + 0.5, y + HG.mt[1] + 0.5] };
}

// the body as the cloth sees it: nothing behind him may come forward of his back, nothing in front may sink into his thighs
function pushOut(kind, q, g, z) {
  if (kind === 'back') {
    const lim = q[1] < g.hip[1] ? lerp(g.neck[0] - 4.2 * z, g.hip[0] - 5.2 * z, clamp((q[1] - g.neck[1]) / (g.hip[1] - g.neck[1] || 1))) : Math.min(g.hip[0] - 5.2 * z, Math.min(g.legN.knee[0], g.legF.knee[0]) - 3.6 * z + (q[1] > g.legN.knee[1] ? 1.5 * z : 0));
    if (q[0] > lim) q[0] = lim;
  } else if (kind === 'front') {
    const kn = g.legN.knee[0] > g.legF.knee[0] ? g.legN : g.legF, t = clamp((q[1] - kn.root[1]) / (kn.knee[1] - kn.root[1] || 1)), lim = lerp(kn.root[0], kn.knee[0], t) + 3.2 * z;
    if (q[1] <= kn.knee[1] + 2 && q[0] < lim) q[0] = lim;
  }
  if (q[1] > -1) q[1] = -1;   // the floor
}

export function drape(an, name, R, id, D, HELMS) {
  const frames = an.frames, n = frames.length, Z = R.Z, z = R.k, names = Object.keys(CHAINS).filter((c) => D[c]);
  swings(an, R);
  if (!names.length) return an;
  const HN = D.helmGrid || R.cfg.helm, HG = { at: HN.at, mt: HN.mt || [HN.at[0] - 2, 1] };
  // each frame's skeleton and anchors, carried along by the root motion the clip has taken
  let x0 = 0; const key = frames.map((fr) => {
    const g = R.solve(fr.p), p = fr.p, helm = helmOf(g, R, D, growXY(p, Z), HG), at = {}; for (const c of names) at[c] = CHAINS[c].anchor(g, R, D, p, helm);
    const r = { g, at, x0: x0 - (p.rx || 0) * Z, dur: fr.dur }; x0 += (fr.adv || 0) * Z; return r; });
  const cycle = x0;
  for (const c of names) {
    const S = CHAINS[c].make(D, z), m = S.n; let pos = S.rest.map((q) => add(key[0].at[c], q)), prev = pos.map((q) => [...q]);
    const stepTick = (A, g, shift) => {
      // verlet: carry each free point on, pull it toward its rest place, then hold the lengths
      for (let i = 1; i < m; i++) {
        const q = pos[i], vm = S.vmax || 2.2, vx = clamp((q[0] - prev[i][0]) * S.drag, -vm, vm), vy = clamp((q[1] - prev[i][1]) * S.drag, -vm, vm), k = S.k(i), rx = A[0] + S.rest[i][0], ry = A[1] + S.rest[i][1];
        prev[i] = [q[0], q[1]]; q[0] += vx + (rx - q[0]) * k; q[1] += vy + S.g + (ry - q[1]) * k;
      }
      pos[0] = [A[0], A[1]];
      for (let it = 0; it < 4; it++) for (let i = 1; i < m; i++) {
        const a = pos[i - 1], b = pos[i], d = sub(b, a), l = len(d) || 0.001, k = (l - S.seg) / l; b[0] -= d[0] * k; b[1] -= d[1] * k;
        if (S.stiff && i > 1) {   // a feather's spine bends, it does not fold or knot: each point keeps clear of the one before last, and at least four fifths of its length from the root
          const c = pos[i - 2], e = sub(b, c), le = len(e) || 0.001, lo = S.seg * 1.72; if (le < lo) { b[0] = c[0] + (e[0] / le) * lo; b[1] = c[1] + (e[1] / le) * lo; }
          const r0 = pos[0], er = sub(b, r0), lr = len(er) || 0.001, lo2 = S.seg * i * 0.8; if (lr < lo2) { b[0] = r0[0] + (er[0] / lr) * lo2; b[1] = r0[1] + (er[1] / lr) * lo2; }
        }
        if (S.push) pushOut(S.push, b, shift ? { ...g, hip: [g.hip[0] + shift, g.hip[1]], neck: [g.neck[0] + shift, g.neck[1]], legN: mv(g.legN, shift), legF: mv(g.legF, shift) } : g, z);
      }
    };
    // settle at rest in the first pose
    for (let t = 0; t < 120; t++) stepTick(key[0].at[c], key[0].g, 0);
    const out = new Array(n), laps = an.loop ? 3 : 1;
    for (let lap = 0; lap < laps; lap++) {
      if (lap) { for (let i = 0; i < m; i++) { pos[i][0] -= cycle; prev[i][0] -= cycle; } }   // the loop comes round: back to the start of the floor
      for (let i = 0; i < n; i++) {
        const a = key[i], b = an.loop ? key[(i + 1) % n] : key[Math.min(n - 1, i + 1)], bx = an.loop && i === n - 1 ? cycle : b.x0, at = Math.min(a.dur - 1, Math.floor(a.dur * 0.3));
        for (let t = 0; t < a.dur; t++) {
          const s = t / a.dur, A = [lerp(a.at[c][0] + a.x0, b.at[c][0] + bx, s), lerp(a.at[c][1], b.at[c][1], s)];
          stepTick(A, a.g, a.x0);
          if (t === at && lap === laps - 1) out[i] = pos.map((q) => [+(q[0] - A[0]).toFixed(1), +(q[1] - A[1]).toFixed(1)]);
        }
      }
    }
    frames.forEach((fr, i) => { fr.p = { ...fr.p, sim: { ...(fr.p.sim || {}), [c]: out[i] } }; });
  }
  return an;
}
// What a kind's own painter hangs on its weapon (a standard's cloth, a pennon) is drawn by that painter from a few
// numbers in the pose. cfg.swing gives those numbers weight: for each { len, anchor(g, p, R), out(d, speed, tick, p, g) }
// a short chain is hung from the anchor and carried through the clip like every other; `out` is handed where its free
// end stands from the anchor (d), how fast the anchor is going and the tick, and returns the pose fields to set.
function swings(an, R) {
  const list = R.cfg.swing || []; if (!list.length) return; const frames = an.frames, n = frames.length, Z = R.Z;
  for (const sw of list) {
    let x0 = 0; const key = frames.map((fr) => { const g = R.solve(fr.p), r = { g, at: sw.anchor(g, fr.p, R), x0: x0 - (fr.p.rx || 0) * Z, dur: fr.dur }; x0 += (fr.adv || 0) * Z; return r; }), cycle = x0;
    const m = 4, seg = (sw.len * Z) / (m - 1), G0 = sw.g ?? 0.2, drag = sw.drag ?? 0.9; let pos = Array.from({ length: m }, (_, i) => [key[0].at[0], key[0].at[1] + i * seg]), prev = pos.map((q) => [...q]);
    const step = (A) => { for (let i = 1; i < m; i++) { const q = pos[i], vx = clamp((q[0] - prev[i][0]) * drag, -2.4, 2.4), vy = clamp((q[1] - prev[i][1]) * drag, -2.4, 2.4); prev[i] = [q[0], q[1]]; q[0] += vx; q[1] += vy + G0; }
      pos[0] = [A[0], A[1]]; for (let it = 0; it < 4; it++) for (let i = 1; i < m; i++) { const a = pos[i - 1], b = pos[i], d = sub(b, a), l = len(d) || 0.001, k = (l - seg) / l; b[0] -= d[0] * k; b[1] -= d[1] * k; } };
    for (let t = 0; t < 90; t++) step(key[0].at);
    const out = new Array(n), laps = an.loop ? 3 : 1; let T = 0;
    for (let lap = 0; lap < laps; lap++) { if (lap) for (let i = 0; i < m; i++) { pos[i][0] -= cycle; prev[i][0] -= cycle; } if (lap === laps - 1) T = 0;
      for (let i = 0; i < n; i++) { const a = key[i], b = an.loop ? key[(i + 1) % n] : key[Math.min(n - 1, i + 1)], bx = an.loop && i === n - 1 ? cycle : b.x0, at = Math.min(a.dur - 1, Math.floor(a.dur * 0.3)); let A0 = null;
        for (let t = 0; t < a.dur; t++, T++) { const s = t / a.dur, A = [lerp(a.at[0] + a.x0, b.at[0] + bx, s), lerp(a.at[1], b.at[1], s)]; step(A);
          if (t === at && lap === laps - 1) out[i] = sw.out(sub(pos[m - 1], A), A0 ? len(sub(A, A0)) : 0, T, frames[i].p, a.g) || {}; A0 = A; } } }
    frames.forEach((fr, i) => { fr.p = { ...fr.p, ...out[i] }; });
  }
}
const mv = (lg, dx) => ({ ...lg, root: [lg.root[0] + dx, lg.root[1]], knee: [lg.knee[0] + dx, lg.knee[1]] });
const growXY = (p, Z) => ({ ...p, hx: (p.hx || 0) * Z, hy: (p.hy || 0) * Z });

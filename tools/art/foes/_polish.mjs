// The finishing pass every foe family goes through at bake time (tools/bake_packs.mjs calls polish(atlas, meta) on
// each foe_<family> before it is packed). It brings the castle's foes up to the look of the first three risen dead:
//
//   1. no single-pixel noise: lone pixels one ramp step off their surroundings join them, and checker dither inside a
//      body (dither is kept for glows, smears and deaths that thin away) settles into its darker tone;
//   2. a wider run of values: along the one light's diagonal, the crest of each lit band climbs one more step of its
//      master ramp and the far end of each shadow band drops one more, so forms end in a glint and a plum core
//      instead of three neighbouring mid tones;
//   3. readability: a kind whose body sits too close to the back wall's values is lifted a ramp step;
//   4. a second clean-up, so step 2 leaves clusters and never specks.
//
// Every pixel it writes is a colour of the same master ramp as the one it replaces (tools/art/palette.mjs). It only
// touches the frames of a kind's own animations: missiles, puffs and other effects (meta.shots, kinds named _fx) are
// left as painted. A kind can opt out or tune it: meta.kinds[id]._polish = false | { lift, glint: false, spread: false, clean: false,
// skip: [clip names] } (clean: false keeps its own specks, as an eye's catchlight, with the rest off it is left as painted).
import * as PAL from '../palette.mjs';

// ---- every master ramp, and for each colour the places it sits
const RAMPS = [], WHERE = new Map(), SKIP = new Set();
(function walk(o, path) {
  if (Array.isArray(o) && o.length > 1 && o.every((v) => typeof v === 'number')) {
    const id = RAMPS.length; RAMPS.push(o); o.forEach((c, i) => { if (!WHERE.has(c)) WHERE.set(c, []); WHERE.get(c).push([id, i]); });
    const t = o[o.length - 1];   // a ramp that never leaves the dark is a hollow (sockets, rib gaps): it stays one
    if (/smear|flash|flame|fire|glow|spark|bolt|light/i.test(path) || (t & 255) * 0.3 + ((t >> 8) & 255) * 0.59 + ((t >> 16) & 255) * 0.11 < 65) SKIP.add(id);
    return;
  }
  if (o && typeof o === 'object' && !Array.isArray(o)) for (const k of Object.keys(o)) walk(o[k], path + '.' + k);
})(PAL, '');
const lumOf = (c) => ((c & 255) * 0.3 + ((c >> 8) & 255) * 0.59 + ((c >> 16) & 255) * 0.11);

const framesOf = (kind) => { const out = new Set(); for (const a of Object.values(kind || {})) if (a && Array.isArray(a.frames)) for (const f of a.frames) if (typeof f === 'string') out.add(f); return out; };

export function polish(atlas, meta) {
  const byName = new Map(atlas.items.map((it) => [it.name, it])), done = new Set(), stats = { kinds: 0, frames: 0, lifted: [] };
  for (const [id, kind] of Object.entries(meta.kinds || {})) {
    if (id.startsWith('_') || kind._polish === false) continue;
    const o = kind._polish || {}, items = [...framesOf(kind)].map((n) => byName.get(n)).filter((it) => it && !done.has(it));
    if (!items.length) continue; delete kind._polish;
    // which ramp each colour belongs to, for this kind: the ramp that owns the most of the kind's pixels
    const count = new Map(), weight = new Array(RAMPS.length).fill(0);
    // o.skip: clips added to a kind that are polished with it but do not weigh in on its tones (so its old frames stay as they were)
    const basis = o.skip ? (() => { const keep = framesOf(Object.fromEntries(Object.entries(kind).filter(([n]) => !o.skip.includes(n)))); return items.filter((it) => keep.has(it.name)); })() : items;
    for (const it of (basis.length ? basis : items)) for (const c of it.img.d) if (c >>> 24 === 255 && WHERE.has(c)) count.set(c, (count.get(c) || 0) + 1);
    for (const [c, n] of count) for (const [r] of WHERE.get(c)) weight[r] += n / WHERE.get(c).length;
    const home = new Map(); for (const c of count.keys()) { let best = null; for (const w of WHERE.get(c)) if (!best || weight[w[0]] > weight[best[0]]) best = w; home.set(c, best); }
    // readability: how dark is the body?
    let lsum = 0, ln = 0; for (const [c, n] of count) { const h = home.get(c); if (SKIP.has(h[0])) continue; lsum += lumOf(c) * n; ln += n; }
    const mean = ln ? lsum / ln : 255, lift = o.lift ?? (mean < 46 ? 1 : 0); if (lift) stats.lifted.push(`${id} (${mean.toFixed(0)})`);
    // 3b. the tones a kind uses of each ramp, spread: its lightest tone climbs a step, and where it shades in three
    // neighbouring steps or fewer its darkest drops one (the same for every frame, so nothing flickers)
    const used = new Map(); for (const [c, n] of count) { const [r, i] = home.get(c); if (SKIP.has(r)) continue; if (!used.has(r)) used.set(r, new Array(RAMPS[r].length).fill(0)); used.get(r)[i] += n; }
    const remap = new Map();
    if (o.spread !== false) for (const [r, u] of used) {
      const tot = u.reduce((a, b) => a + b, 0), top = u.length - 1; if (top < 3 || tot < 40) continue; let lo = 0, hi = top; while (u[lo] < tot * 0.04 && lo < top) lo++; while (u[hi] < tot * 0.04 && hi > 0) hi--;
      if (hi <= lo) continue; const m = u.map((_, i) => i);
      if (hi < top) for (let i = hi; i <= top; i++) m[i] = Math.min(top, i + 1);
      if (lo > 0 && hi - lo <= 2 && mean > 60) for (let i = 0; i <= lo; i++) m[i] = Math.max(0, i - 1);
      remap.set(r, m);
    }
    for (const it of items) { done.add(it); polishFrame(it.img, home, { lift, glint: o.glint !== false, remap, clean: o.clean !== false }); stats.frames++; }
    stats.kinds++;
  }
  return stats;
}

function polishFrame(img, home, o) {
  const w = img.w, h = img.h, d = img.d, N = w * h;
  const rid = new Int16Array(N).fill(-1), idx = new Int8Array(N);
  const read = () => { for (let i = 0; i < N; i++) { const c = d[i], hm = c >>> 24 === 255 ? home.get(c) : null; if (hm && !SKIP.has(hm[0])) { rid[i] = hm[0]; idx[i] = hm[1]; } else rid[i] = -1; } };
  const write = () => { for (let i = 0; i < N; i++) if (rid[i] >= 0) d[i] = RAMPS[rid[i]][idx[i]]; };
  read();
  if (o.lift) for (let i = 0; i < N; i++) if (rid[i] >= 0) { const top = RAMPS[rid[i]].length - 1; if (idx[i] < top - 1 || (idx[i] < top && top < 4)) idx[i] = Math.min(top, idx[i] + o.lift); }
  if (o.clean) clean(rid, idx, w, h, true);   // a kind that places its own clusters and glints (an eye's catchlight) may skip it: { clean: false }
  if (o.remap) for (let i = 0; i < N; i++) if (rid[i] >= 0) { const m = o.remap.get(rid[i]); if (m) idx[i] = m[idx[i]]; }
  if (o.glint) { stretch(rid, idx, w, h); clean(rid, idx, w, h, false); }
  write();
}

// lone pixels and checker dither inside a body
function clean(rid, idx, w, h, checker) {
  const at = (x, y) => (x >= 0 && y >= 0 && x < w && y < h ? y * w + x : -1);
  if (checker) {
    // ordered dither between two tones of one ramp: the tone flips at every step (or every second step) along a row
    // and a column. Such a patch settles into the darker of its two tones (the lit crest comes back in stretch()).
    const same = (i, j) => j >= 0 && rid[j] === rid[i];
    const flips = (x, y, dx, dy, st) => { const i = y * w + x; let n = 0, lo = idx[i], prev = idx[i]; for (let k = -2; k <= 2; k++) { if (!k) continue; } for (let k = -2 * st; k < 2 * st; k += st) { const a = at(x + dx * k, y + dy * k), b = at(x + dx * (k + st), y + dy * (k + st)); if (a < 0 || b < 0 || !same(i, a) || !same(i, b)) return null; if (Math.abs(idx[a] - idx[b]) > 2) return null; if (idx[a] !== idx[b]) n++; lo = Math.min(lo, idx[a], idx[b]); } return n >= 4 ? lo : null; };
    const out = Int8Array.from(idx);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x; if (rid[i] < 0) continue;
      for (const st of [1, 2]) { const a = flips(x, y, 1, 0, st), b = flips(x, y, 0, 1, st); if (a !== null && b !== null) { out[i] = Math.min(a, b); break; } }
    }
    // the fringe of a settled patch: a lighter pixel with settled neighbours on both sides goes with them
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; if (rid[i] < 0 || out[i] !== idx[i]) continue; let n = 0, lo = 99; for (const j of [i - 1, i + 1, i - w, i + w]) if (rid[j] === rid[i] && out[j] !== idx[j]) { n++; lo = Math.min(lo, out[j]); } if (n >= 2 && lo < idx[i] && idx[i] - lo <= 2) out[i] = lo; }
    idx.set(out);
  }
  // lone pixels: no neighbour of its own tone, most neighbours one other tone of the same ramp a step away
  for (let pass = 0; pass < 2; pass++) {
    const out = Int8Array.from(idx);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x, r = rid[i]; if (r < 0) continue; const v = idx[i]; let own = 0, lo = 0, hi = 0, lo2 = 0, hi2 = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { if (!dx && !dy) continue; const j = at(x + dx, y + dy); if (j < 0 || rid[j] !== r) continue; const u = idx[j]; if (u === v) own++; else if (u === v - 1) lo++; else if (u === v + 1) hi++; else if (u < v) lo2++; else hi2++; }
      if (own) continue;
      if (lo >= 5) out[i] = v - 1; else if (hi >= 5) out[i] = v + 1; else if (lo + lo2 >= 6) out[i] = v - 1; else if (hi + hi2 >= 6) out[i] = v + 1;
    }
    idx.set(out);
  }
}

// widen the values along the light: rays run from the lower back to the upper front (x + 1, y - 1)
function stretch(rid, idx, w, h) {
  const up = new Uint8Array(w * h), dn = new Uint8Array(w * h);
  const ray = (x, y) => {
    let run = [];
    const flush = () => {
      const n = run.length; if (n >= 5) {
        const r = rid[run[0]], top = RAMPS[r].length - 1; let mx = -1, mn = 99; for (const i of run) { if (idx[i] > mx) mx = idx[i]; if (idx[i] < mn) mn = idx[i]; }
        if (mx > mn && top >= 3) {
          // the longest stretch of the lightest tone: its upper-front part climbs a step
          if (mx < top) { let bs = -1, bl = 0, s = -1; for (let k = 0; k <= n; k++) { const on = k < n && idx[run[k]] === mx; if (on && s < 0) s = k; if (!on && s >= 0) { if (k - s > bl) { bl = k - s; bs = s; } s = -1; } }
            if (bl >= 3) { const m = Math.max(1, Math.round(bl * 0.4)), e = bs + bl - (bs + bl === n ? 1 : 0), from = Math.max(bs, e - m - (bl >= 6 ? 1 : 0)); for (let k = from; k < Math.min(e, from + m); k++) up[run[k]] = 1; } }
          // the darkest tone where the form turns away at its lower back: its far part drops a step
          if (mn > 0) { let l = 0; while (l < n && idx[run[l]] === mn) l++; if (l >= 3 && l < n) { const m = Math.max(1, Math.round(l * 0.4)); for (let k = 0; k < m; k++) dn[run[k]] = 1; } }
        }
      }
      run = [];
    };
    for (; x < w && y >= 0; x++, y--) { const i = y * w + x; if (rid[i] < 0 || (run.length && rid[run[0]] !== rid[i])) flush(); if (rid[i] >= 0) run.push(i); }
    flush();
  };
  for (let y = 0; y < h; y++) ray(0, y); for (let x = 1; x < w; x++) ray(x, h - 1);
  // keep only marks that sit in a cluster of at least three (no specks, no hairlines of one pixel)
  const keep = (m) => { const out = new Uint8Array(m.length); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (!m[i]) continue; let n = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const X = x + dx, Y = y + dy; if ((dx || dy) && X >= 0 && Y >= 0 && X < w && Y < h && m[Y * w + X] && rid[Y * w + X] === rid[i] && idx[Y * w + X] === idx[i]) n++; } if (n >= 2) out[i] = 1; } return out; };
  const U = keep(up), D = keep(dn);
  for (let i = 0; i < idx.length; i++) { if (U[i]) idx[i]++; else if (D[i]) idx[i]--; }
}

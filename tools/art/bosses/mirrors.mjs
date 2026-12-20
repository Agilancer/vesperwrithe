// The Reflection, the boss of the Gallery of Mirrors (src/bosses/mirrors.js). Atlas boss_mirrors.
// Lord Straker as the glass sees him: his own baked frames (tools/art/hero.mjs), every pixel recast in shadow by its
// value - night-violet through to a cold rim, the scarf a deep bruised purple, the eyes burning red - so the man bun,
// the shaved sides and the scarf read at a glance as his, and nothing else of him does. He carries the shadow of a sabre.
// Also: the gallery's standing mirrors (whole, lit from within, cracked, cracked and lit, shattered), shards of glass at
// sixteen headings, glass strewn on the floor, and the Reflection breaking apart (four stages of cracks).
// Faces right; feet on y = 0; units are pixels.
import { Img, C, clamp, lerp, Atlas, hash, bayer, rgb } from '../px.mjs';
import { Frame, ribbon, cyl, add, sub, len, LIGHT } from '../rig.mjs';
import { bakeHero, snapA, weaponImg, ANGLES } from '../hero.mjs';
import { HERO, INK, BOSSES_3 as B } from '../palette.mjs';

const ID = 'mirrors';
const SH = B.shade, SS = B.shadeScarf, SE = B.shadeEye, MI = B.mirror, BR = B.brass;
const tone = (R, v, d = 0) => R[clamp(Math.floor(clamp(v) * (R.length - 0.001)) + d, 0, R.length - 1)];
const lum = (c) => { const [r, g, b] = rgb(c); return (0.3 * r + 0.59 * g + 0.11 * b) / 255; };

// ------------------------------------------------------------------------------------------------ the shadow
// the hero's colours by kind: the scarf keeps its own purple ramp, the hair a step lighter than the rest so the bun and
// the crest of the undercut stand out against the head, the whites of the eyes go red. Everything else by its value.
const SCARF = new Map(HERO.scarf.map((c, i) => [c, SS[i]]));
const HAIR = new Map([...HERO.hair.map((c, i) => [c, SH[2 + i]]), ...HERO.buzz.map((c, i) => [c, SH[2 + i]])]);
const EYE_W = C('#f4f0ff'), EYE_P = C('#1b1024');
function shadow(c) {
  if (SCARF.has(c)) return SCARF.get(c);
  if (HAIR.has(c)) return HAIR.get(c);
  if (c === EYE_W) return SE[1];
  if (c === EYE_P) return SE[0];
  if (c === INK) return SH[0];
  const v = lum(c); return SH[clamp(Math.round(Math.pow(v, 0.58) * 7.8 + 0.54), 0, 7)];
}
// the blade of the shadow sabre: dark violet steel with the cold rim along its edge; its smear the same cold light
function shadowBlade(c) { const v = lum(c); return v > 0.8 ? SH[7] : v > 0.55 ? SH[6] : v > 0.35 ? SH[5] : v > 0.18 ? SH[3] : SH[1]; }
const recolor = (img, fn) => { const o = new Img(img.w, img.h); for (let i = 0; i < img.d.length; i++) if (img.d[i] >>> 24) o.d[i] = fn(img.d[i]); return o; };

// ------------------------------------------------------------------------------------------------ the mirrors
// a standing mirror on claw feet: a gilt frame with an arched head and a crest, the glass within. state: 0 whole,
// 1 lit from within (the tell: something in it), 2 cracked, 3 cracked and lit, 4 shattered (a few teeth of glass left)
export const GLASS = { x: -17, y: -86, w: 34, h: 74 };   // the glass, relative to the mirror's feet (for the game's clip)
function drawMirror(state) {
  const F = new Frame(64, 112, 32, 106), c = F.P([0, 0]), gx = c[0] + GLASS.x, gy = c[1] + GLASS.y, gw = GLASS.w, gh = GLASS.h;
  const arch = (x, y) => { const cx = gx + gw / 2, r = gw / 2, ay = gy + r; return y >= ay || (x + 0.5 - cx) ** 2 + (y + 0.5 - ay) ** 2 <= r * r; };
  const lit = state === 1 || state === 3, cracked = state === 2 || state === 3;
  // the frame: two posts on claw feet, the arched surround, the crest
  F.part((L) => {
    for (const s of [-1, 1]) { const x = c[0] + s * 21; ribbon(L, [[x, c[1] - 12], [x, c[1] - 2]], [5, 5], cyl(BR)); L.ellipse(x + s * 2, c[1] - 1.5, 4, 2, BR[3]); L.rect(x + s * 3 - 1, c[1] - 1, 2, 1, BR[5]); }
    for (let y = gy - 4; y < gy + gh + 4; y++) for (let x = gx - 4; x < gx + gw + 4; x++) {
      const inner = arch(x, y) && y < gy + gh && x >= gx && x < gx + gw, outer = (() => { const cx = gx + gw / 2, r = gw / 2 + 4, ay = gy + gw / 2; return (y >= ay || (x + 0.5 - cx) ** 2 + (y + 0.5 - ay) ** 2 <= r * r) && y < gy + gh + 4; })();
      if (!outer || inner) continue;
      const rim = !(() => { const cx = gx + gw / 2, r = gw / 2 + 2, ay = gy + gw / 2; return (y >= ay || (x + 0.5 - cx) ** 2 + (y + 0.5 - ay) ** 2 <= r * r) && y < gy + gh + 2 && x >= gx - 2 && x < gx + gw + 2; })();
      const left = x < gx + gw / 2, top = y < gy + gw / 2;
      L.px(x, y, rim ? (left || top ? BR[5] : BR[3]) : (left || top ? BR[4] : BR[2]));
      if (!rim && (y - gy) % 9 === 0) L.px(x, y, BR[1]);
    }
    // the crest: a gilt shell over the arch
    for (let i = -6; i <= 6; i++) for (let j = 0; j < 6 - Math.abs(i) * 0.6; j++) L.px(c[0] + i, gy - 5 - j, j === 0 ? BR[2] : Math.abs(i) % 3 === 0 ? BR[3] : BR[5]);
  });
  // the glass: night blue in the depths, two cold bands of sheen across it; lit from within it glows violet
  F.part((L) => {
    for (let y = gy; y < gy + gh; y++) for (let x = gx; x < gx + gw; x++) {
      if (!arch(x, y)) continue;
      const u = (x - gx) / gw, v = (y - gy) / gh, d = (x - gx) + (y - gy) * 0.55;
      let i = 1 + Math.round((1 - v) * 1.4 + u * 0.6);
      if (d % 40 > 6 && d % 40 < 11) i = 4; else if (d % 40 > 11 && d % 40 < 13) i = 5;
      let col = MI[clamp(i, 0, 6)];
      if (state === 4) { if (y < gy + gh - 8 - ((x * 7) % 9) || (x * 5) % 7 === 0) continue; col = MI[i > 3 ? 4 : 2]; }
      if (lit) { const r = Math.hypot(u - 0.5, (v - 0.55) * 1.6); col = r < 0.25 ? SH[6] : r < 0.42 ? SH[5] : (x + y) % 2 ? SH[4] : col; }
      L.px(x, y, col);
    }
    if (state === 4) for (let x = gx; x < gx + gw; x++) L.px(x, gy + gh - 1, MI[1]);
    if (cracked) {   // a star of cracks from a point low on the glass
      const o = [gx + gw * 0.62, gy + gh * 0.58];
      for (let k = 0; k < 7; k++) { const a = k * 0.9 + 0.3, l = 12 + (k % 3) * 9; let p = o; for (let s = 0; s < l; s += 1) { const q = [o[0] + Math.cos(a + Math.sin(s * 0.3) * 0.15) * s, o[1] + Math.sin(a + Math.sin(s * 0.3) * 0.15) * s]; const x = Math.round(q[0]), y = Math.round(q[1]); if (!arch(x, y) || x < gx || x >= gx + gw || y >= gy + gh) break; L.px(x, y, s % 5 < 3 ? MI[6] : MI[0]); p = q; } }
    }
  });
  for (let y = F.oy + 1; y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.px(x, y, 0);
  F.finish();
  return F;
}
// a shard of mirror glass flying at heading k (k * 22.5 deg from +x, clockwise on screen): a sliver, its lit facet, a glint
function drawShard(k) {
  const F = new Frame(28, 28, 14, 14), u = [Math.cos((k * Math.PI) / 8), Math.sin((k * Math.PI) / 8)], n = [-u[1], u[0]], c = F.P([0, 0]);
  F.part((L) => {
    const P = (a, b) => add(add(c, u, a), n, b);
    L.poly([P(8, 0), P(1, -3), P(-7, -1), P(-6, 1.6), P(1, 2.4)], MI[3]);
    L.poly([P(8, 0), P(1, -3), P(-6, -0.5), P(1, 0)], MI[5]);
    const g = P(5, -0.6); L.px(Math.round(g[0]), Math.round(g[1]), MI[6]);
  });
  F.finish({ color: SH[1] }); return F;
}
// glass strewn on the floor where the mirrors burst
function drawStrewn(k) {
  const F = new Frame(48, 12, 24, 10);
  F.part((L) => { for (let i = 0; i < 14; i++) { const x = Math.round(F.ox - 20 + hash(i, k, 3) * 40), l = 2 + Math.round(hash(i, k, 4) * 3); L.hline(x, x + l, F.oy - (i % 3 === 0 ? 1 : 0), i % 4 === 0 ? MI[6] : i % 2 ? MI[4] : MI[2]); } });
  return F;
}

// ------------------------------------------------------------------------------------------------ bake
// the hero's animations the Reflection uses, and his sabre
const ANIMS = ['idle', 'run', 'jump', 'apex', 'fall', 'land', 'crouch', 'dash', 'hurt', 'slash_stand', 'slash_air', 'slash_crouch', 'cast'];
export function bake() {
  const H = bakeHero(), atlas = new Atlas(1024), kinds = { [ID]: {} }, byName = new Map(H.atlas.items.map((it) => [it.name, it]));
  const put = (from, to, fn) => { const it = byName.get(from); if (!it) return null; const img = recolor(it.img, fn); atlas.add(to, img, { ox: it.ox, oy: it.oy }); return it; };
  for (const name of ANIMS) {
    const a = H.anims[name], m = (kinds[ID][name] = { frames: [], dur: a.dur, loop: a.loop, sc: a.sc, hd: a.hd, wa: a.wa, wm: a.wm, wl: a.wl, ey: a.ey });
    a.frames.forEach((f) => { put(f, 'r_' + f, shadow); m.frames.push('r_' + f); });
  }
  // the sabre, at every angle; its smears; and where its blows land, per frame
  const T = H.tsets.slash39, sab = { reach: 39, frames: [], trails: {}, hit: T.hit, down: snapA(-90) };   // the sabre's set: a slash of reach 39
  ANGLES.forEach((_, ai) => { const F = weaponImg('saber', ai), k = 'r_saber_' + ai; atlas.add(k, recolor(F.img, shadowBlade), { ox: F.ox, oy: F.oy }); sab.frames.push(k); });
  for (const [an, tr] of Object.entries(T.trails)) { sab.trails[an] = {}; for (const [i, f] of Object.entries(tr)) { put(f, 'r_' + f, shadowBlade); sab.trails[an][i] = 'r_' + f; } }
  // breaking apart: his hurt frame, cracks running wider over it and pieces of him gone
  { const it = byName.get(H.anims.hurt.frames[1]), base = recolor(it.img, shadow);
    for (let s = 0; s < 4; s++) { const img = recolor(base, (c) => c); const w = img.w, h = img.h;
      for (let k = 0; k < 3 + s * 3; k++) { let x = Math.floor(hash(k, s, 1) * w), y = Math.floor(hash(k, 9, 2) * h); for (let t = 0; t < 10 + s * 4; t++) { if (img.a(x, y)) img.px(x, y, t % 4 === 3 ? SE[1] : SH[7]); x += hash(k, t, 3) < 0.5 ? 1 : -1; y += hash(k, t, 4) < 0.6 ? 1 : 0; } }
      if (s >= 2) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (img.a(x, y) && hash(x >> 2, y >> 2, 7) < (s - 1) * 0.22) img.px(x, y, 0);
      atlas.add(`crack_${s}`, img, { ox: it.ox, oy: it.oy }); } }
  // the echo that runs out of the second glass: its dash, every other pixel gone
  H.anims.dash.frames.forEach((f, i) => { const it = byName.get(f), img = recolor(it.img, shadow); for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if ((x + y) & 1) img.px(x, y, 0); atlas.add(`p_dash_${i}`, img, { ox: it.ox, oy: it.oy }); });
  for (let s = 0; s < 5; s++) { const F = drawMirror(s); atlas.add(`mirror_${s}`, F.img, { ox: F.ox, oy: F.oy }); }
  for (let i = 0; i < 16; i++) { const F = drawShard(i); atlas.add(`shard_${i}`, F.img, { ox: F.ox, oy: F.oy }); }
  for (let i = 0; i < 2; i++) { const F = drawStrewn(i); atlas.add(`strewn_${i}`, F.img, { ox: F.ox, oy: F.oy }); }
  const hex = (c) => '#' + [c & 255, (c >> 8) & 255, (c >> 16) & 255].map((v) => v.toString(16).padStart(2, '0')).join('');
  kinds[ID]._meta = { sabre: sab, glass: GLASS, scarf: SS.map(hex), ink: hex(SH[0]) };   // read by the game as F.an({ ..., anim: '_meta' })
  return { atlas, meta: { kinds } };
}

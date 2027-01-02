import { techniqueSound } from './gameSounds.js';
// What an afflicted or signature weapon does beyond its edge, and the arts (src/arms.js TECHS) loosed with UP + STRIKE.
//   the look of a swing: an afflicted weapon is ringed in a glow of its affliction's ramp (two dithered rings that shimmer),
//     its smear is recoloured into that ramp, and motes of it come off the blade while it cuts (src/afflict.js styles them)
//   the gifts of the signature arms: echo (each blow struck again by its ghost), thirst (the edge grows on what it kills),
//     souls (each kill rises as a soul that hunts the next)
//   the arts: he holds UP and strikes; it costs the art's mana and plays the weapon's own swing, and on the frame the blow
//     lands the art goes out: a crescent wave, the weapon itself flung and wheeling home, five cuts at once, a step through
//     them, a line of eruptions, the floor broken both ways, a fan of shards, lightning that leaps, a nova, blades out of the
//     dark, a spiral lance, a whirlwind, a cloud, three souls in orbit, a spectral host, a volley, a splinter, the moon-cut,
//     the whirlwind of the blade. Everything is drawn here in the ramps of afframps.js, rasterised as it goes, never a
//     bitmap turned or scaled (the flung weapon flies in the angles the arms pack already holds).
import { armAtk, strPart } from './heft.js';
import { G, WEAPONS, rnd, irnd, clamp, overlap } from './state.js';
import { TECHS, AFFLICT } from './arms.js';
import { AFF_RAMP, PLAIN_RAMP } from './afframps.js';
import * as A from './artfx.js';
import { ART, draw, animAt, canvasOf, need, atlasMeta, swept } from './assets.js';
import { floorAt, wallAt, solid } from './world.js';
import { number, spawnFx } from './fx.js';
import { sfx, playerSfx } from './audio.js';
import { foes, foeBox, smite } from './enemies.js';
import { afflict, burst, mote, arc, hazard } from './afflict.js';
import { figureOf } from './player.js';   // (likewise a cycle, called only at run time)
import { packOf, gift, stat } from './magic.js';   // (a cycle, but only called at run time)

const RAMP = (aff) => AFF_RAMP[aff] || PLAIN_RAMP;
const T = () => G.tfx || (G.tfx = []);
const elOf = (aff) => (aff ? AFFLICT[aff].el : null);

// ---------------------------------------------------------------- the edge that grows (thirst) and his attack with it
export const thirstOf = (id) => { const w = WEAPONS[id]; if (!w || !w.thirst) return 0; return Math.min(25, Math.floor(((G.save.thirst || {})[id] || 0) / 20)); };
// how long he has carried the road, for the arms that grow with it (age): one for every quarter of an hour, twenty at most
// the lords he has brought down, for the arms that grow with them (age): two for each, twenty at most
export const ageOf = () => Math.min(20, 2 * Object.keys(G.save.bosses || {}).length);
// a sworn blade in his hand is as keen as the depths he has reached, two depths on (never past the last): what its forging
// at depth 17 is held back by until he gets there (the depth tiers of src/shop.js tierAt)
const oathEdge = (w) => { if (!w.oath) return 0; const lv = G.save.deep || 0, t = Math.min(17, (lv <= 5 ? Math.round(Math.max(0, lv) * 1.2) : Math.min(17, Math.round(8 + ((lv - 6) * 9) / 17))) + 2); return -Math.round(w.atk * (1 - (6 + 2.4 * t) / (6 + 2.4 * 17))); };
// what a weapon's gifts add to its edge right now: its thirst, the lords it has seen fall (age), a sworn blade's depth, and
// two that are weighed on his whole blow: brink (nothing at half his life, two fifths more at three tenths and under) and
// vigil (a fifth more while he has nine tenths of his life or better)
export const giftLive = (id) => { const w = WEAPONS[id], s = G.save; if (!w || !s.hpMax) return 0; const r = s.hp / s.hpMax; return (w.brink ? clamp((0.5 - r) / 0.2, 0, 1) * 0.4 : 0) + (w.vigil && r >= 0.9 ? 0.2 : 0); };
export const edgeOf = (id) => { const w = WEAPONS[id]; if (!w) return 0; const flat = thirstOf(id) + (w.age ? ageOf() : 0) + oathEdge(w), m = giftLive(id);
  return flat + (m ? Math.round((armAtk(id) + flat + strPart(id, stat('str'), gift('atk'))) * m) : 0); };

// ---------------------------------------------------------------- glows: a lazy frame ringed in its affliction's light
const GLOW = new Map(); swept(() => { GLOW.clear(); SMEAR.clear(); SPECTRE.clear(); });   // (docs/MEMORY.md)
function framePixels(atlas, name) {
  const a = ART.atlases[atlas], f = a && a.frames[name]; if (!a || !f || !a.img) return null;
  const c = canvasOf(f.w, f.h), x = c.getContext('2d'); x.drawImage(a.img, f.x, f.y, f.w, f.h, 0, 0, f.w, f.h); return { f, d: x.getImageData(0, 0, f.w, f.h) };
}
const rgb = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
// the glow of an afflicted arm: a rim one pixel deep round its HOT parts only (the pixels painted in the affliction's own
// ramp: the edges and the last third of a blade; failing those, the brightest two fifths of the sprite, a hammer's head),
// never round its haft or grip. Solid tones, no dither: the ramp's light on the faces that look up and left, its mid tone
// elsewhere; on the odd phase only the lit faces show, so it breathes.
function glowCanvas(atlas, name, aff, ph, flip) {
  const key = atlas + '|' + name + '|' + aff + '|' + (ph & 1) + (flip ? 'f' : ''); let g = GLOW.get(key); if (g !== undefined) return g;
  const src = framePixels(atlas, name); if (!src) return null;
  const { f, d } = src, W = f.w + 4, H = f.h + 4, A = new Uint8Array(W * H), R = RAMP(aff).map(rgb), hot = new Set(R.slice(2).map((c) => (c[0] << 16) | (c[1] << 8) | c[2]));
  let n = 0, lo = 255, hi = 0; const lum = (i) => (d.data[i] * 3 + d.data[i + 1] * 6 + d.data[i + 2]) / 10;
  for (let y = 0; y < f.h; y++) for (let x = 0; x < f.w; x++) { const i = (y * f.w + x) * 4; if (!d.data[i + 3]) continue; const l = lum(i); lo = Math.min(lo, l); hi = Math.max(hi, l); if (hot.has((d.data[i] << 16) | (d.data[i + 1] << 8) | d.data[i + 2])) { A[(y + 2) * W + x + 2] = 2; n++; } else A[(y + 2) * W + x + 2] = 1; }
  if (n < 8) { const cut = lo + (hi - lo) * 0.6; for (let y = 0; y < f.h; y++) for (let x = 0; x < f.w; x++) { const i = (y * f.w + x) * 4; if (d.data[i + 3] && lum(i) >= cut) A[(y + 2) * W + x + 2] = 2; } }
  const at = (x, y) => (x >= 0 && y >= 0 && x < W && y < H ? A[y * W + x] : 0);
  const c = canvasOf(W, H), x2 = c.getContext('2d'), out = x2.createImageData(W, H), q = out.data;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (A[y * W + x]) continue;
    const lit = at(flip ? x - 1 : x + 1, y) === 2 || at(x, y + 1) === 2, any = lit || at(flip ? x + 1 : x - 1, y) === 2 || at(x, y - 1) === 2; if (!any || (!lit && (ph & 1))) continue;
    const col = lit ? R[3] : R[2], X = flip ? W - 1 - x : x, i = (y * W + X) * 4; q[i] = col[0]; q[i + 1] = col[1]; q[i + 2] = col[2]; q[i + 3] = 255;
  }
  x2.putImageData(out, 0, 0); g = { c, ox: (flip ? f.w - f.ox : f.ox) + 2, oy: f.oy + 2 };
  if (GLOW.size > 400) GLOW.delete(GLOW.keys().next().value);
  GLOW.set(key, g); return g;
}
// drawn under the sprite it rings, with the sprite's own origin
export function drawGlow(ctx, atlas, name, x, y, flip, aff) {
  if (!aff || !ART.atlases[atlas]) return; const g = glowCanvas(atlas, name, aff, (G.tick >> 2) & 1, flip); if (!g) return;
  ctx.drawImage(g.c, Math.round(x) - g.ox, Math.round(y) - g.oy);
}
// a smear of the hero's (hero atlas) recoloured into an affliction's ramp, by how light each of its tones is
const SMEAR = new Map();
export function drawSmear(ctx, name, x, y, flip, aff) {
  const H = ART.atlases.hero, f = H && H.frames[name]; if (!f) return;
  if (!aff) { draw(ctx, 'hero', name, x, y, flip); return; }   // (`draw` makes the mirrored sheet if he has never yet been seen facing left)
  const key = name + '|' + aff + (flip ? 'f' : ''); let c = SMEAR.get(key);
  if (!c) {
    const src = framePixels('hero', name); if (!src) return; const R = RAMP(aff).map(rgb), d = src.d.data; c = canvasOf(f.w, f.h); const x2 = c.getContext('2d'), out = x2.createImageData(f.w, f.h), q = out.data;
    for (let yy = 0; yy < f.h; yy++) for (let xx = 0; xx < f.w; xx++) { const i = (yy * f.w + xx) * 4; if (!d[i + 3]) continue; const l = d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11, col = R[l > 235 ? 4 : l > 190 ? 3 : l > 130 ? 2 : 1], o = (yy * f.w + (flip ? f.w - 1 - xx : xx)) * 4; q[o] = col[0]; q[o + 1] = col[1]; q[o + 2] = col[2]; q[o + 3] = 255; }
    x2.putImageData(out, 0, 0); SMEAR.set(key, c); if (SMEAR.size > 300) SMEAR.delete(SMEAR.keys().next().value);
  }
  ctx.drawImage(c, Math.round(x) - (flip ? f.w - f.ox : f.ox), Math.round(y) - f.oy);
}
// a figure of the hero's as a spectre (cached per frame): his frame in the affliction's tones, lit along the edge he leads with.
// st is how far gone it is: 0 whole, 1 and 2 blown to tatters, each row of it dragged back the way he came; whole or not, it is thin from the knee down
const SPECTRE = new Map();
const flaw = (a, b, c) => { let h = (Math.imul(a, 374761393) + Math.imul(b, 668265263) + Math.imul(c, 1274126177)) | 0; h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
function spectre(name, flip, aff, st = 0) {
  const key = name + '|' + aff + (flip ? 'f' : '') + st; let s = SPECTRE.get(key); if (s) return s;
  const H = ART.atlases.hero, f = H && H.frames[name], src = f && framePixels('hero', name); if (!src) return null;
  const pad = 22, W = f.w + pad, R = RAMP(aff).map(rgb), d = src.d.data, c = canvasOf(W, f.h), x2 = c.getContext('2d'), out = x2.createImageData(W, f.h), q = out.data, on = (x, y) => x >= 0 && y >= 0 && x < f.w && y < f.h && d[(y * f.w + x) * 4 + 3] > 0;
  const set = (x, y, col) => { if (x < 0 || x >= W) return; const o = (y * W + (flip ? W - 1 - x : x)) * 4; q[o] = col[0]; q[o + 1] = col[1]; q[o + 2] = col[2]; q[o + 3] = 255; };   // x runs from his back (0) to his front
  for (let y = 0; y < f.h; y++) {
    const row = y >> 1, drag = Math.round(flaw(row, 3, 1) * [3, 9, 16][st]), gone = Math.max([0, 0.34, 0.66][st], (y / f.h - 0.74) * 2.4); let first = -1;
    for (let x = 0; x < f.w; x++) { if (!on(x, y)) continue; if (first < 0) first = x; if (gone && flaw(row, (x + drag) >> 3, 7) < gone) continue; const i = (y * f.w + x) * 4, l = d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11, edge = !on(x + 1, y) || !on(x + 1, y - 1), top = !on(x, y - 1); set(x + pad - (st ? drag : 0), y, R[Math.max(1, (edge ? 4 : top || l > 118 ? 3 : l > 40 ? 2 : 1) - st)]); }
    if (first >= 0 && flaw(row, 9, 2) > 0.45) for (let k = 1; k <= drag + 3; k++) set(first + pad - (st ? drag : 0) - k, y, R[k < (drag + 3) / 2 ? 2 - (st > 1 ? 1 : 0) : 1]);   // what trails off his back
  }
  x2.putImageData(out, 0, 0); s = { c, ox: flip ? f.w - f.ox : f.ox + pad, oy: f.oy }; if (SPECTRE.size > 160) SPECTRE.delete(SPECTRE.keys().next().value); SPECTRE.set(key, s); return s;
}

// ---------------------------------------------------------------- the swing: motes off the blade while it cuts
export function swingFx(p, a, box) {
  const w = WEAPONS[a.id]; if (!w || !w.aff || !box) return;
  const n = w.cls === 'heavy' ? 3 : 2;
  for (let k = 0; k < n; k++) { const x = box[0] + rnd(0, box[2]), y = box[1] + rnd(0, box[3]); burst(w.aff, x, y, 1, 0); }
}

// ---------------------------------------------------------------- the blow lands: the affliction, the echoes, and what a kill feeds
export function blowLanded(e, dmg, w, p) {
  if (!w) return;
  if (w.aff) afflict(e, w.aff, dmg, { heavy: w.cls === 'heavy', from: p.x, hand: true });
  echoOf(e, w, dmg); if (G.save.abil.ph_twin && !(e.hp <= 0)) T().push({ kind: 'twinned', z: e, t: 0, life: TWIN[0] + 7, dmg: Math.max(1, Math.round(dmg * TWIN[1])), aff: w.aff, x: e.x, y: e.y, f: p.face });
  if (e.hp <= 0) killed(e, w, p);
}
// the echo of a blow: half of what it did (a sworn blade's, a third), struck again a breath behind as a set number: no second
// crit, weakness or curse on top. Called for the blow of his hand and for his weapon thrown or shot (src/magic.js hurtFoe).
export function echoOf(e, w, dmg) { if (w && w.echo && !(e.hp <= 0)) for (let k = 1; k <= w.echo; k++) T().push({ kind: 'echo', z: e, t: 0, at: 5 * k, dmg: Math.max(1, Math.round(dmg * (w.oath ? 0.35 : 0.5))), aff: w.aff, x: e.x, y: e.y }); }
export function killed(e, w, p) {
  if (!w) return; const id = Object.keys(WEAPONS).find((k) => WEAPONS[k] === w);
  if (w.thirst && id) { const s = G.save; s.thirst = s.thirst || {}; s.thirst[id] = (s.thirst[id] || 0) + 1; if (s.thirst[id] % 20 === 0 && s.thirst[id] <= 500) number(p.x, p.y - 72, 'THIRST +1', RAMP('bleed')[4]); }
  if (w.kindle && w.aff) {   // its kills spread it: what it slew bursts, and those beside it take the affliction (which may meet one they hold)
    const b = foeBox(e), x = b[0] + b[2] / 2, y = b[1] + b[3] / 2; burst(w.aff, x, y, 14, 14); T().push({ kind: 'kring', x, y, aff: w.aff, t: 0, life: 12 });
    for (const z of foes()) { if (z === e) continue; const zb = foeBox(z); if (Math.hypot(zb[0] + zb[2] / 2 - x, zb[1] + zb[3] / 2 - y) < 64) afflict(z, w.aff, Math.max(2, (id ? armAtk(id) : w.atk) * 0.6), { share: 0.6, from: x, lay: true }); } }
  if (w.souls) { const b = foeBox(e); T().push({ kind: 'soul', x: b[0] + b[2] / 2, y: b[1] + b[3] / 2, vx: 0, vy: -2, t: 0, life: 150, dmg: Math.max(2, Math.round((id ? armAtk(id) : w.atk) * 0.6)), aff: w.aff || 'curse', hits: new Set() }); }
}

// ---------------------------------------------------------------- the arts
// an art's blow on everything in a box. `combo`: an art's cuts never count toward a foe's hit-streak escape (the last of a
// flurry must not whiff), though they keep their hit-stop. o.cap = { n: Map, max }: no more than `max` of one cast's blows
// land on any one foe, and those after the first only keep its affliction alive (they fill no gauge).
const hitBox = (box, dmg, o) => { let n = 0; for (const z of foes()) { if (o.hits && o.hits.has(z)) continue; if (!overlap(box, foeBox(z))) continue; const had = o.cap ? o.cap.n.get(z) || 0 : 0; if (o.cap && had >= o.cap.max) continue;
  if (smite(z, dmg, o.fromX ?? G.player.x, z.y - 30, { cls: o.cls || 'slash', el: elOf(o.aff), aff: o.aff, hits: o.hits, heavy: o.heavy, combo: true, lightAff: had > 0, onKill: o.onKill })) { n++; if (o.cap) o.cap.n.set(z, had + 1); } } return n; };
// he may loose an art: holding UP, with mana for it, and nothing at hand that UP would answer
// (the mana goes when the art goes out, on the blow's frame: a swing a hit breaks costs nothing). The arts that run on the
// floor are not asked for in the air.
const GROUND_ARTS = new Set(['quake', 'pillar', 'blink', 'drill', 'muster', 'vortex', 'bloom']);
let noMana = 0;
export function wantsTech(p, up, id = G.save.equip) {
  const w = WEAPONS[id]; if (!w || !w.tech || !up || G.prompt || G.rite) return null;
  if (GROUND_ARTS.has(w.tech) && !p.onGround) return null;
  const t = TECHS[w.tech]; if (G.save.mp < t.mp) { if (G.tick - noMana > 60) { noMana = G.tick; sfx('deny'); number(p.x, p.y - 70, 'NO MANA', '#8f98b5'); } return null; }
  return w.tech;
}
// on the frame the blow lands
// an art that carries him through a blow makes him untouchable for its length, but only once a second: mana cannot buy an unbroken shield
const artInv = (p, n) => { if (G.tick - (p.artInvAt ?? -999) >= 60) { p.inv = Math.max(p.inv, n); p.artInvAt = G.tick; } };
export function loosenTech(p, a, atk) {
  const w = WEAPONS[a.id], t = TECHS[a.tech]; if (!w || !t || G.save.mp < t.mp) return;
  if (GROUND_ARTS.has(a.tech) && !p.onGround) return;   // a floor art he left the floor during: it does not go out, and costs nothing
  G.save.mp -= t.mp; number(p.x, p.y - 74, t.name, RAMP(w.aff)[4]); techniqueSound(a.tech);
  const aff = w.aff || (w.el ? null : null), f = p.face, dmg = Math.max(1, Math.round(atk * t.k)), y = p.y - (a.stance === 'crouch' ? 24 : 34), base = { aff, dmg, hits: new Set(), t: 0 };
  const onKill = (z) => killed(z, w, p);
  switch (a.tech) {
    case 'wave': T().push({ ...base, kind: 'wave', x: p.x + f * 22, y, vx: f * 6.2, life: 46, h: w.cls === 'heavy' ? 26 : 20, f, onKill }); playerSfx('swingHeavy'); break;
    case 'hurl': { need(packOf(a.id)); const pk = packOf(a.id), keys = Object.keys((atlasMeta(pk) || {}).frames || {}).filter((k) => k.startsWith('w_' + a.id + '_')).map((k) => +k.split('_').pop());
      T().push({ ...base, kind: 'hurl', x: p.x + f * 16, y, vx: f * 5.4, vy: 0, life: 150, out: 30, id: a.id, pk, spin: spinOrder(keys.filter((k) => k % 5 === 0).length >= 8 ? keys.filter((k) => k % 5 === 0) : keys), reach: w.reach || 30, f, onKill }); playerSfx('swing'); break; }
    case 'flurry': for (let k = 0; k < 5; k++) T().push({ ...base, kind: 'cut', x: p.x + f * (14 + (w.reach || 30) * 0.5), y: y + rnd(-10, 8), at: 3 + k * 4, life: 3 + k * 4 + 8, r: 12 + (w.reach || 30) * 0.45, tilt: rnd(-0.9, 0.9), f, strike: true, hits: new Set(), onKill }); break;
    case 'blink': { const x0 = p.x; let x1 = p.x; for (let s = 0; s < 124; s += 4) { if (wallAt(p.x + f * (s + 4), p.y, 6, 50) || floorAt(p.x + f * (s + 4), p.y - 8, p.y + 10) === null) break; x1 = p.x + f * (s + 4); }
      const H = ART.atlases.hero, cur = H.anims[a.name], fr = cur ? cur.frames[animAt(cur, a.t)[0]] : null;
      for (let k = 0; k < 4; k++) T().push({ kind: 'ghost', x: x0 + ((x1 - x0) * k) / 4, y: p.y, frame: fr, flip: f < 0, aff: aff || 'void', t: -k * 2, life: 18 });
      hitBox([Math.min(x0, x1) - 10, p.y - 56, Math.abs(x1 - x0) + 20, 56], dmg, { ...base, aff, cls: 'slash', onKill }); p.x = x1; artInv(p, 20); G.shake = Math.max(G.shake, 3); sfx('dash');
      for (let k = 0; k < 10; k++) burst(aff || 'void', x0 + (x1 - x0) * Math.random(), p.y - rnd(8, 48), 1, 2); break; }
    case 'pillar': { let x0 = p.x + f * 40; for (const z of foes()) { const b = foeBox(z), zx = b[0] + b[2] / 2, d = (zx - p.x) * f; if (d > 24 && d < (x0 - p.x) * f + 140 && Math.abs(z.y - p.y) < 40) { x0 = zx; break; } }   // the first bursts under the foe in front of him
      for (let k = 0; k < 4; k++) { const x = x0 + f * k * 30, fy = floorAt(x, p.y - 40, p.y + 40); if (fy === null || solid(x, p.y - 20)) break; T().push({ ...base, kind: 'pillar', x, y: fy, at: k * 7, life: k * 7 + 22, hits: new Set(), onKill }); } playerSfx('swingHeavy'); break; }
    case 'quake': for (const d of [-1, 1]) T().push({ ...base, kind: 'quake', x: p.x + d * 14, x0: p.x + d * 14, y: p.y, vx: d * 4.6, life: 38, hits: new Set(), onKill }); G.shake = Math.max(G.shake, 6); playerSfx('land'); break;
    case 'shards': for (let k = -2; k <= 2; k++) { const an = k * 0.2; T().push({ ...base, kind: 'shard', x: p.x + f * 20, y, vx: f * Math.cos(an) * 6.6, vy: Math.sin(an) * 6.6, life: 42, hits: new Set(), onKill }); } playerSfx('swing'); break;
    case 'chain': { let from = [p.x + f * 24, y], n = 0, first = null, back = false; const hit = new Set();
      for (let k = 0; k < 5; k++) { let best = null, bd = k ? 130 : 230; for (const z of foes()) { if (hit.has(z)) continue; const b = foeBox(z), zx = b[0] + b[2] / 2, zy = b[1] + b[3] / 2; if (!k && Math.sign(zx - p.x) === -f && Math.abs(zx - p.x) > 16) continue; const d = Math.hypot(zx - from[0], zy - from[1]); if (d < bd) { bd = d; best = [z, zx, zy]; } }
        if (!best && k === 1 && first) { best = first; back = true; }   // nothing else to leap to: it comes back once on the first
        if (!best) break; if (!first) first = best; hit.add(best[0]); T().push({ kind: 'link', x0: from[0], y0: from[1], x1: best[1], y1: best[2], z: best[0], at: k * 3, t: 0, life: k * 3 + 1, aff: aff || 'shock', dmg, onKill }); from = [best[1], best[2]]; n++; if (back) break; }
      if (!n) arc(p.x + f * 20, y, p.x + f * 120, y + rnd(-10, 10), aff || 'shock', 8); sfx('tick'); break; }
    case 'nova': T().push({ ...base, kind: 'nova', x: p.x, y: p.y - 30, life: 18, hits: new Set(), onKill }); G.shake = Math.max(G.shake, 4); playerSfx('swingHeavy'); break;
    case 'rain': { const fy = p.y, tg = foes().map((z) => { const b = foeBox(z); return [b[0] + b[2] / 2, (b[0] + b[2] / 2 - p.x) * f, z]; }).filter((q) => q[1] > 8 && q[1] < 240 && Math.abs(q[2].y - p.y) < 90).sort((a, b) => a[1] - b[1]).slice(0, 6);   // the six nearest ahead: the blades fall on them (twice or more on a lone one), or in a row if there is nobody
      const cap = { n: new Map(), max: 2 }, slots = [...tg, ...tg].slice(0, 6), last = tg.length ? tg[tg.length - 1][0] : p.x + f * 14;   // two on any one foe at the most; the rest fall on in a row beyond
      for (let k = 0; k < 6; k++) { const x = k < slots.length ? slots[k][0] + (k >= tg.length ? rnd(-6, 6) : 0) : last + f * 22 * (k - slots.length + 1) + rnd(-4, 4); T().push({ ...base, cap, kind: 'blade', x, y: Math.max(G.cam.y - 10, fy - 190), vy: 0, fy, at: k * 4, life: 70, hits: new Set(), onKill }); } playerSfx('swing'); break; }
    case 'drill': T().push({ ...base, kind: 'drill', f, life: 20, hits: new Set(), every: 5, onKill }); artInv(p, 22); sfx('dash'); break;
    case 'vortex': T().push({ ...base, kind: 'vortex', x: p.x + f * 30, y: p.y, vx: f * 2.6, life: 84, every: 12, onKill }); playerSfx('swing'); break;
    case 'bloom': hazard(p.x + f * 60, p.y, aff || 'poison', Math.max(1, dmg), { kind: 'cloud', life: 190, w: 76, every: 20 }); for (let k = 0; k < 14; k++) burst(aff || 'poison', p.x + f * 60 + rnd(-30, 30), p.y - rnd(4, 40), 1, 2); sfx('squelch'); break;
    case 'souls': G.tfx = T().filter((o) => o.kind !== 'orbit'); for (let k = 0; k < 3; k++) T().push({ ...base, kind: 'orbit', a: (k * Math.PI * 2) / 3, life: 240, cd: new Map(), onKill }); sfx('level'); break;   // one choir at a time: a second casting renews it
    case 'muster': for (let k = 0; k < 4; k++) T().push({ ...base, kind: 'host', x: p.x - f * (18 + k * 16), y: p.y, vx: f * 5, f, at: k * 4, life: 70 + k * 4, hits: new Set(), onKill }); playerSfx('swingHeavy'); break;
    case 'iai': G.freeze = Math.max(G.freeze, 10); T().push({ ...base, kind: 'iai', x: p.x + f * 10, y, f, len: 300, life: 22, onKill }); playerSfx('swingHeavy'); break;
    case 'whirl': T().push({ ...base, kind: 'whirl', life: 26, every: 8, f0: p.face, onKill }); playerSfx('swingHeavy'); break;
    case 'volley': case 'split': break;   // ranged: loose() fires the fan (src/magic.js)
  }
}
// a colossal sword's blow on the floor: a short shock runs on from its point along the stone (no mana: it is the weight)
export function colossalThud(p, w, atk) {
  const f = p.face, x = p.x + f * (10 + w.reach * 0.95), fy = floorAt(x, p.y - 16, p.y + 16); if (fy === null) return;
  T().push({ kind: 'quake', small: true, aff: w.aff || 'quake', dmg: Math.max(1, Math.round(atk * 0.3)), hits: new Set(), t: 0, x, y: fy, x0: x, vx: f * 4.2, life: 16, onKill: (z) => killed(z, w, p) });
}
// the angles the arms pack holds a weapon at, in the order of a turn (their index is the hero bake's ANGLES: ten pitches a quadrant)
const RATIOS = [[1, 0], [4, 1], [3, 1], [2, 1], [3, 2], [1, 1], [2, 3], [1, 2], [1, 3], [1, 4]];
const angleOf = (i) => { const q = Math.floor(i / 10), [x, y] = RATIOS[i % 10], v = [[x, y], [-y, x], [-x, -y], [y, -x]][q]; return Math.atan2(v[1], v[0]); };
const spinOrder = (keys) => keys.map((i) => [i, angleOf(i)]).sort((a, b) => a[1] - b[1]);

// ---------------------------------------------------------------- every tick
// His Own Reflection (ph_twin, won of the Other Straker in the Inverted Keep): he strikes, and a moment after he strikes again, where he stood, and is nobody. His frames
// and where he was are kept while a swing lasts and shown TWIN[0] ticks after; what the blow did, it does again for that share of it, and that wakes nothing else.
const TWIN = [15, 0.35]; let swing = null;
function twin(p) {
  if (!G.save.abil.ph_twin) return; const a = p.atk; if (!a || a.cls === 'throw' || a.cls === 'shoot') { swing = null; return; }
  if (!swing || swing.a !== a) { swing = { kind: 'twin', a, log: [], t: 0, life: 90, x: p.x, y: p.y }; T().push(swing); } const [n, i] = figureOf(p), an = ART.atlases.hero.anims[n]; if (an) swing.log.push([an.frames[i], p.x, p.y, p.face]);
}
export function updateTechs() {
  const p = G.player, L = T(); twin(p);
  for (const o of L) {
    o.t++;
    switch (o.kind) {
      case 'wave': o.x += o.vx; if (solid(o.x + o.vx, o.y)) o.t = o.life; hitBox([o.x - 9, o.y - o.h, 18, o.h * 2], o.dmg, o); if (o.t % 2 === 0) burst(o.aff || 'gust', o.x - o.vx * 2, o.y + rnd(-o.h, o.h) * 0.7, 1, 0); break;
      case 'hurl': {
        if (o.t === o.out) o.hits.clear();
        if (o.t >= o.out) { const dx = p.x - o.x, dy = p.y - 36 - o.y, d = Math.hypot(dx, dy) || 1; o.vx += (dx / d) * 0.55; o.vy += (dy / d) * 0.55; const v = Math.hypot(o.vx, o.vy); if (v > 5.6) { o.vx *= 5.6 / v; o.vy *= 5.6 / v; } if (d < 14) { o.t = o.life; sfx('tick'); } } else o.vx *= 0.975;
        o.x += o.vx; o.y += o.vy; hitBox([o.x - 12, o.y - 12, 24, 24], o.dmg, o); if (o.aff && o.t % 3 === 0) burst(o.aff, o.x, o.y, 1, 6); break; }
      case 'cut': if (o.strike && o.t === o.at) { hitBox([o.f > 0 ? o.x - o.r : o.x - o.r, o.y - o.r, o.r * 2, o.r * 2], o.dmg, o); playerSfx('swing'); if (o.aff) burst(o.aff, o.x, o.y, 3, o.r * 0.6); } break;
      case 'twin': if (o.t - TWIN[0] >= o.log.length && o !== swing) o.t = o.life; break;
      case 'twinned': if (o.t === TWIN[0] && o.z && !o.z.dead && o.z.hp > 0) { const b = foeBox(o.z); o.x = b[0] + b[2] / 2; o.y = b[1] + b[3] / 2; smite(o.z, o.dmg, o.x - o.f * 20, o.z.y - 30, { cls: 'slash', soft: true, echo: true, col: '#c2e2ff' }); playerSfx('swing'); } break;
      case 'echo': if (o.t === o.at && o.z && !o.z.dead && o.z.hp > 0) { const b = foeBox(o.z); o.x = b[0] + b[2] / 2; o.y = b[1] + b[3] / 2; smite(o.z, o.dmg, p.x, o.z.y - 30, { cls: 'slash', soft: true, echo: true, aff: o.aff, el: elOf(o.aff), col: RAMP(o.aff)[4] }); playerSfx('swing'); } break;
      case 'pillar': if (o.t === o.at + 3) { hitBox([o.x - 9, o.y - 64, 18, 64], o.dmg, o); G.shake = Math.max(G.shake, 2); } if (o.t > o.at && o.t < o.at + 16 && o.t % 2 === 0) burst(o.aff || 'burn', o.x + rnd(-6, 6), o.y - rnd(4, 60), 1, 0); break;
      case 'quake': { const nx = o.x + o.vx, fy = floorAt(nx, o.y - 16, o.y + 16); if (fy === null || wallAt(nx, fy, 4, 16)) { o.t = o.life; break; } o.x = nx; o.y = fy; hitBox([o.x - 9, o.y - 24, 18, 24], o.dmg, { ...o, heavy: true }); if (o.t % 3 === 0) mote(o.x, o.y - 4, o.aff || 'quake', { sh: 'chip', vx: rnd(-1.2, 1.2) - o.vx * 0.15, vy: rnd(-3.6, -2), g: 0.22, life: irnd(14, 22) }); if (o.t % 4 === 0) spawnFx('dust', o.x, o.y, { front: false }); break; }
      case 'shard': o.x += o.vx; o.y += o.vy; if (solid(o.x, o.y)) { o.t = o.life; burst(o.aff || 'frost', o.x - o.vx, o.y, 4, 3); break; } if (hitBox([o.x - 4, o.y - 4, 8, 8], o.dmg, o)) { o.t = o.life; burst(o.aff || 'frost', o.x, o.y, 4, 3); } break;
      case 'link': if (o.t === o.at + 1 && o.z && !o.z.dead) { arc(o.x0, o.y0, o.x1, o.y1, o.aff, 10); smite(o.z, o.dmg, o.x0, o.z.y - 30, { cls: 'stab', soft: true, spell: true, aff: o.aff, el: elOf(o.aff), chained: true, onKill: o.onKill }); burst(o.aff, o.x1, o.y1, 5, 4); } break;
      case 'nova': { const r = 8 + (o.t / o.life) * 92; for (const z of foes()) { if (o.hits.has(z)) continue; const b = foeBox(z), d = Math.hypot(b[0] + b[2] / 2 - o.x, b[1] + b[3] / 2 - o.y); if (d < r + Math.max(b[2], b[3]) / 2) smite(z, o.dmg, o.x, z.y - 30, { cls: 'heavy', heavy: true, soft: true, spell: true, aff: o.aff, el: elOf(o.aff), hits: o.hits, onKill: o.onKill }); } break; }
      case 'blade': if (o.t < o.at) break; o.vy = Math.min(10, o.vy + 1.2); o.y += o.vy; { const fy = floorAt(o.x, o.y - 12, o.y + 12); if (fy !== null && o.y >= fy - 2 || o.y > o.fy + 4) { o.y = fy ?? o.fy; o.land = (o.land || 0) + 1; if (o.land === 1) { burst(o.aff || 'radiance', o.x, o.y - 4, 5, 6); spawnFx('dust', o.x, o.y, { front: false }); } if (o.land > 10) o.t = o.life; } } hitBox([o.x - 5, o.y - 22, 10, 24], o.dmg, o); break;
      case 'drill': { const nx = p.x + o.f * 5.2; if (!wallAt(nx, p.y, 6, 50) && floorAt(nx, p.y - 8, p.y + 10) !== null) p.x = nx; p.vx = 0; if (o.t % o.every === 0) { o.hits.clear(); hitBox([o.f > 0 ? p.x : p.x - 54, p.y - 46, 54, 30], o.dmg, o); } if (o.t % 2 === 0) burst(o.aff || 'gust', p.x + o.f * rnd(20, 50), p.y - 32 + rnd(-8, 8), 1, 0); break; }
      case 'vortex': { const nx = o.x + o.vx, fy = floorAt(nx, o.y - 20, o.y + 20); if (fy === null || wallAt(nx, o.y, 10, 30)) o.vx = 0; else { o.x = nx; o.y = fy; }
        for (const z of foes()) if (!z.boss && Math.abs(z.x - o.x) < 80 && Math.abs(z.y - o.y) < 50) z.vx = Math.sign(o.x - z.x) * 1.6;
        if (o.t % o.every === 0) hitBox([o.x - 20, o.y - 52, 40, 52], o.dmg, { ...o, hits: null }); if (o.t % 2 === 0) mote(o.x + rnd(-14, 14), o.y - rnd(4, 48), o.aff || 'gust', { sh: 'wisp', vx: rnd(-1.5, 1.5), vy: -0.6, life: 14 }); break; }
      case 'orbit': { o.a += 0.085; o.x = p.x + Math.cos(o.a) * 30; o.y = p.y - 34 + Math.sin(o.a) * 14; for (const z of foes()) { if ((o.cd.get(z) || 0) > G.tick || !overlap([o.x - 6, o.y - 6, 12, 12], foeBox(z))) continue; o.cd.set(z, G.tick + 30); smite(z, o.dmg, o.x, z.y - 30, { cls: 'stab', soft: true, spell: true, aff: o.aff, el: elOf(o.aff), onKill: o.onKill }); burst(o.aff || 'curse', o.x, o.y, 4, 3); } if (o.t % 4 === 0) mote(o.x, o.y, o.aff || 'curse', { sh: 'dot', vx: 0, vy: 0, life: 10 }); break; }
      case 'soul': { const z = foes().reduce((b, q) => { const d = Math.hypot(q.x - o.x, q.y - 30 - o.y); return !b || d < b[1] ? [q, d] : b; }, null);
        if (z && z[1] < 260) { const dx = z[0].x - o.x, dy = z[0].y - 30 - o.y, d = z[1] || 1; o.vx += (dx / d) * 0.4; o.vy += (dy / d) * 0.4; } else o.vy -= 0.02;
        const v = Math.hypot(o.vx, o.vy); if (v > 4) { o.vx *= 4 / v; o.vy *= 4 / v; } o.x += o.vx; o.y += o.vy;
        if (hitBox([o.x - 5, o.y - 5, 10, 10], o.dmg, { ...o, cls: 'stab' })) { o.t = o.life; burst(o.aff, o.x, o.y, 8, 4); } if (o.t % 3 === 0) mote(o.x, o.y, o.aff, { sh: 'wisp', vx: -o.vx * 0.2, vy: -o.vy * 0.2, life: 12 }); break; }
      case 'host': if (o.t < o.at) break; { const nx = o.x + o.vx; if (wallAt(nx, o.y, 6, 40) || floorAt(nx, o.y - 10, o.y + 10) === null) { o.t = o.life; break; } o.x = nx; hitBox([o.x - 10, o.y - 54, 20, 54], o.dmg, o); if (o.t % 3 === 0) burst(o.aff || 'radiance', o.x - o.f * 8, o.y - rnd(10, 50), 1, 0); } break;
      case 'iai': if (o.t === 2) { const x0 = o.f > 0 ? o.x : o.x - o.len, box = [x0, o.y - 16, o.len, 32]; for (const z of foes()) if (overlap(box, foeBox(z))) { smite(z, o.dmg, p.x, z.y - 30, { cls: 'slash', aff: o.aff, el: elOf(o.aff), onKill: o.onKill, col: '#ffd84a' }); burst(o.aff || 'gust', z.x, z.y - 30, 8, 8); } G.shake = Math.max(G.shake, 6); } break;
      case 'whirl': if (!o.back) { if (p.atk && o.t < o.life - 2) p.face = Math.floor(o.t / 4) & 1 ? -o.f0 : o.f0; else { p.face = o.f0; o.back = true; } }   // he turns round with the blade, and ends facing as he began
        if (o.t % o.every === 1) { o.hits.clear(); hitBox([p.x - 62, p.y - 58, 124, 58], o.dmg, o); playerSfx('swing'); } if (o.t % 2 === 0) burst(o.aff || 'gust', p.x + Math.cos(o.t * 0.5) * 50, p.y - 28 + Math.sin(o.t * 0.5) * 18, 1, 0); break;
    }
  }
  G.tfx = L.filter((o) => o.t < o.life);
}
export const resetTechs = () => { G.tfx = []; };

// ---------------------------------------------------------------- drawing
const px = (ctx, c, x, y, w = 1, h = 1) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); };
// a ring of sound or light: a band two pixels deep round an ellipse, broken into dashes of five (never loose dots)
export function band(ctx, R, x, y, rx, ry, ph = 0, bright = true) {
  const n = Math.max(16, Math.round(Math.PI * (rx + ry) * 1.3)), seen = new Set();
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a), back = sn < -0.2;
    for (const [d, col] of [[0, back ? R[2] : bright ? R[4] : R[3]], [-1, back ? R[2] : R[3]]]) { const X = Math.round(x + c * (rx + d)), Y = Math.round(y + sn * (ry + d)), key = X * 4096 + Y; if (seen.has(key)) continue; seen.add(key); px(ctx, col, X, Y); } }
  const a = ph * 0.2, bx = Math.round(x + Math.cos(a) * rx), by = Math.round(y + Math.sin(a) * ry); px(ctx, R[4], bx - 1, by - 1, 3, 3); px(ctx, R[3], bx - 2, by, 5, 1);
}
// Every art is stamped from pictures painted once in src/artfx.js, in the stuff its affliction is made of. What is drawn is
// where the blow is: a picture's body fills the box its blow reaches (updateTechs), and only what is spent trails outside it.
const novaAt = (aff, t, life) => { const k = t / life; return A.front(aff, 8 + k * 92, 0.85, k < 0.3 ? 14 : 13 - k * 9, 10 + k * 16, k < 0.6 ? 0 : (k - 0.56) * 1.25, t >> 1, t < 3 ? 4 : 0); };
// the larger pictures of the arts in his two hands are painted before he looses it: one in every four frames while nothing else is in
// the air, so its first loosing never stalls a phone
const row = (n, f) => Array.from({ length: n }, (_, i) => () => f(i));
const AHEAD = { nova: (a) => row(18, (t) => novaAt(a, t + 1, 18)), pillar: (a) => row(9, (k) => A.pillar(a, k)), whirl: (a) => row(8, (k) => A.whirl(a, k)), iai: (a) => row(12, (k) => A.iai(a, k & 1 ? -1 : 1, k >> 1)), vortex: (a) => row(6, (k) => A.vortex(a, k)), drill: (a) => row(12, (k) => A.drill(a, k & 1 ? -1 : 1, k >> 1)), quake: (a) => row(10, (k) => A.upheaval(a, k & 1 ? -1 : 1, k < 6 ? k >> 1 : 0, k < 6 ? 2 : (k >> 1) - 3, false)), bloom: (a) => row(15, (k) => A.cloud(a || 'poison', 76, 44, k < 12 ? 4 : k - 11, k < 12 ? k : 0)) };
let ahead = null, aheadOf = null;
function prime() {
  const s = G.save; if (!s) return; const key = s.equip + '|' + s.equip2;
  if (key !== aheadOf) { aheadOf = key; ahead = [s.equip, s.equip2].flatMap((id) => { const w = WEAPONS[id]; return w && w.tech && AHEAD[w.tech] ? AHEAD[w.tech](w.aff) : []; }); }
  if (ahead && ahead.length && !(G.tick & 3) && !(G.tfx && G.tfx.length)) ahead.shift()();
}
// the spectral host runs behind him and behind the dead it runs down (called from drawSpellsUnder in src/spellfx.js), a picture
// for every 4 px it covers, as his own run has it, so its feet hold the floor
export function drawTechsUnder(ctx, cx, cy) {
  const H = ART.atlases.hero, run = H && H.anims.run; if (!run) return;
  for (const o of G.tfx || []) {
    if (o.kind === 'twin') { const q = o.log[o.t - TWIN[0]]; if (!q) continue; const s = spectre(q[0], q[3] < 0, 'frost', 0); if (s) ctx.drawImage(s.c, Math.round(q[1] - cx) - s.ox, Math.round(q[2] - cy) - s.oy); continue; }
    if (o.kind !== 'host' || o.t < o.at) continue; const x = o.x - cx, y = o.y - cy, aff = o.aff || 'radiance', left = o.life - o.t, s = spectre(run.frames[Math.floor(o.t * 1.25) % run.frames.length], o.f < 0, aff, left > 10 ? 0 : left > 5 ? 1 : 2);
    if (left > 8) A.put(ctx, A.spear(aff, o.f, (o.t >> 2) & 1), x + o.f * 3, y - 14 - ((o.t >> 2) & 1)); if (s) ctx.drawImage(s.c, Math.round(x) - s.ox, Math.round(y) - s.oy);
  }
}
export function drawTechs(ctx, cx, cy) {
  prime();
  for (const o of G.tfx || []) {
    const R = RAMP(o.aff), x = o.x - cx, y = o.y - cy;
    switch (o.kind) {
      case 'wave': A.put(ctx, A.wave(o.aff, o.h, o.f, o.t >> 1), x, y); break;
      case 'hurl': { if (!o.spin.length || !ART.atlases[o.pk]) { px(ctx, R[3], x - 2, y - 2, 4, 4); break; } const [ai, ang] = o.spin[Math.floor(o.t / 2) % o.spin.length], u = [Math.cos(ang), -Math.sin(ang)], gx = x - u[0] * o.reach * 0.45, gy = y - u[1] * o.reach * 0.45, name = `w_${o.id}_${ai}`;
        A.put(ctx, A.spin(o.aff, o.reach * 0.55, o.f, (o.t >> 1) & 3), x, y); drawGlow(ctx, o.pk, name, gx, gy, false, o.aff); need(o.pk); draw(ctx, o.pk, name, gx, gy); break; }
      case 'cut': if (o.t >= o.at && o.t < o.at + 8) A.put(ctx, A.cut(o.aff, o.r, Math.round(o.tilt * 8), o.f, Math.min(5, o.t - o.at)), x, y); break;
      case 'twinned': { const k = o.t - TWIN[0]; if (k >= 0 && k < 6) A.put(ctx, A.cut('frost', 18, 6, o.f, k), x, y - 4); break; }
      case 'echo': if (o.t >= o.at && o.t < o.at + 9) { const k = o.t - o.at; if (k < 6) A.put(ctx, A.cut(o.aff, 16, 6, 1, k), x, y - 4); if (k > 1 && k < 8) A.put(ctx, A.cut(o.aff, 16, 6, -1, k - 2), x, y - 4); } break;   // the blow again: two cuts crossed, the second on the heels of the first
      case 'ghost': if (o.t >= 0) { const s = spectre(o.frame, o.flip, o.aff, o.t < 6 ? 0 : o.t < 12 ? 1 : 2); if (s) ctx.drawImage(s.c, Math.round(x) - s.ox, Math.round(y) - s.oy); } break;
      case 'pillar': if (o.t >= o.at) { const k = o.t - o.at; A.put(ctx, A.pillar(o.aff, k < 2 ? 0 : k < 4 ? 1 : k < 6 ? 2 : k < 16 ? 3 + ((k >> 1) % 3) : k < 18 ? 6 : k < 20 ? 7 : 8), x, y); } break;
      case 'quake': {   // the crack it leaves along the floor, then the floor itself thrown up at its head
        const x0 = Math.round((o.x0 ?? o.x) - cx), x1 = Math.round(x), lo = Math.min(x0, x1), hi = Math.max(x0, x1), s = A.crack(o.aff, o.t < o.life - 8), d = Math.sign(o.vx) || 1;
        if (s.c) for (let xx = lo; xx < hi; xx += 48) { const w = Math.min(s.c.width, hi - xx); if (w > 0) ctx.drawImage(s.c, 0, 0, w, s.c.height, xx, Math.round(y) - s.oy, w, s.c.height); }
        A.put(ctx, A.upheaval(o.aff, d, Math.floor(Math.abs(o.x - (o.x0 ?? o.x)) / 4.67) % 3, Math.min(2, o.t >> 1), o.small), x, y); break; }
      case 'shard': A.put(ctx, A.dart(o.aff, ((Math.round((Math.atan2(o.vy, o.vx) / (Math.PI * 2)) * 32) % 32) + 32) % 32, (o.t >> 1) & 1), x, y); break;
      case 'kring': { const u = Math.min(11, Math.floor((o.t / o.life) * 12)); A.put(ctx, A.front(o.aff, 6 + ((u + 0.5) / 12) * 58, 0.8, 5 - u * 0.3, 11 - u * 0.5, u < 7 ? 0 : (u - 6) * 0.13, u), x, y); break; }   // a kill that spreads its affliction (kindle)
      case 'nova': { A.put(ctx, novaAt(o.aff, o.t, o.life), x, y); if (o.t < 4) A.put(ctx, A.flash(o.aff, o.aff, 26, o.t), x, y); break; }   // its front stands where its blow has reached
      case 'blade': if (o.t >= o.at) A.put(ctx, A.blade(o.aff, o.land ? o.land - 1 : -1 - ((o.t >> 1) % 3)), x, y); break;
      case 'drill': { const P = G.player; A.put(ctx, A.drill(o.aff, o.f, o.t % 6), P.x - cx + o.f * 16, P.y - 32 - cy); break; }
      case 'vortex': A.put(ctx, A.vortex(o.aff, (o.t >> 1) % 6), x, y); break;
      case 'orbit': case 'soul': { const dx = o.kind === 'orbit' ? -Math.sin(o.a) : o.vx || 0, dy = o.kind === 'orbit' ? Math.cos(o.a) * 0.45 : o.vy || 0; A.put(ctx, A.soul(o.aff, ((Math.round((Math.atan2(-dy, -dx) / (Math.PI * 2)) * 16) % 16) + 16) % 16, (o.t >> 2) % 3), x, y); break; }
      case 'iai': { if (o.t < 3) { const s = A.iai(o.aff, o.f, 0), w = Math.min(o.len, o.t * 120); if (s.c && w) { const n = Math.min(s.c.width, w), sx = o.f > 0 ? 0 : s.c.width - n; ctx.drawImage(s.c, sx, 0, n, s.c.height, Math.round(x) - s.ox + sx, Math.round(y) - s.oy, n, s.c.height); } } else A.put(ctx, A.iai(o.aff, o.f, o.t < 6 ? 1 : o.t < 9 ? 2 : o.t < 13 ? 3 : o.t < 18 ? 4 : 5), x, y); break; }
      case 'whirl': { const P = G.player; A.put(ctx, A.whirl(o.aff, (o.t >> 1) & 7), P.x - cx, P.y - cy); break; }
    }
  }
}

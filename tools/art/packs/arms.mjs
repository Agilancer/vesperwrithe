// The arms packs: every weapon in src/arms.js drawn at each angle the hero's attacks hold it at (never rotated: each
// angle is rasterised from the parts), the lash of every whip and chain on every frame it flies, a bow and its string on
// every frame of the draw, the spin of every thrown arm, the shot of every bow and crossbow, and an icon for each.
// One lazy atlas per kind of weapon (split where a kind would not fit in 1024 x 1024), so a phone only loads the
// atlas of the weapon in his hand (src/assets.js need()), and one lazy atlas of icons for the book and the drops.
//
//   arms_<type>[n]   frames w_<id>_<angle>, t_<id>_<stance>_<i> (lashes), b_<id>_<stance>_<i> (bows), fly_<id>_<k>, shot_<id>_0
//                    meta { arms: [ids], hit: { id: { anim: { i: [x, y, w, h] } } }, fly: { id: frames } }
//   arms_icons       frames i_<id> (top-left origin, at most 18 x 18)
//
// Preview: node tools/art/packs/arms.mjs <type> [out.png] [scale]
import { Img, Atlas, sheet, C } from '../px.mjs';
import { Frame, add } from '../rig.mjs';
import { HERO, INK } from '../palette.mjs';
import { landing, LANDS_AT } from '../../../src/landing.js';
import { ANGLES, WEAPONS as ROAD, attackFrames, lashCells, lashStreak, boxOf, fromArm, TR, HEADED } from '../hero.mjs';
import { WEAPONS, TYPE_IDS, iconKey } from '../../../src/arms.js';
import { drawArm, drawRoad, coil, lashLine, flyFrame, flyCount, flyBox, bowShape, shotShape, strings, asIcon } from '../arms_parts.mjs';

const STANCES = ['stand', 'crouch', 'air'];
// the knuckles of the sword hand laid over the grip (as the hero's own weapons have them)
function glove(L, h, u, n) { const G = HERO.glove; for (const [s, c] of [[1.3, G[3]], [0.3, G[3]], [-0.7, G[2]], [-1.7, G[1]]]) L.px(...add(add(h, n, s), u, 0.2), c); L.px(...add(add(h, n, 0.4), u, 1.2), G[2]); L.px(...add(add(h, n, 0.4), u, -0.9), G[2]); }
export function weaponFrame(id, ai, o = {}) {
  const w = WEAPONS[id], F = new Frame(176, 176, 88, 88), u = ANGLES[ai].u, n = [u[1], -u[0]], h = [F.ox + 0.5, F.oy + 0.5], k = o.k || 1;
  F.part((L) => { if (w.legacy) drawRoad(L, id, h, u, n, k, o.q || 1); else drawArm(L, w, h, u, n, k, o.q || 1); if (o.coil && !w.legacy) coil(L, w, h, u, n, k); if (o.gloved !== false && w.type !== 'fist') glove(L, h, u, n); });
  F.finish({ selout: false }); strings(F.img);
  return F;
}
// an icon: the weapon on the diagonal, sized to the cell, the parts kept chunky
export function iconImg(id, cell = 18) {
  const w = WEAPONS[id], ai = w.type === 'bow' || w.type === 'crossbow' || w.type === 'pistol' ? 4 : 5;
  let k = 1, F = null;
  const coiled = w.cls === 'whip';   // a whip's icon shows its lash coiled by the handle, not the handle alone
  for (let pass = 0; pass < 5; pass++) {
    const q = Math.min(1, 0.46 + k * 0.6); asIcon(true); F = weaponFrame(id, ai, { k, q, gloved: false, coil: coiled }); asIcon(false); const b = F.img.bounds();
    if (b.w <= cell && b.h <= cell) { if (pass || w.legacy || Math.max(b.w, b.h) >= cell - 5) break; k = Math.min(1.7, k * (cell - 2) / Math.max(b.w, b.h)); continue; }   // a small one (a fist, a knife) is drawn larger, to fill its cell
    k *= Math.min(cell / b.w, cell / b.h) * (pass ? 0.94 : 0.98);
  }
  const b = F.img.bounds(), img = new Img(cell, cell); img.blit(F.img.crop(b.x, b.y, b.w, b.h), Math.floor((cell - b.w) / 2), Math.floor((cell - b.h) / 2));
  return img;
}
// which angles each weapon is held at: the hero's attack frames for its animation and length of reach
const lowest = (id, ai) => { const F = weaponFrame(id, ai), b = F.img.bounds(); return b.y + b.h - F.oy; };
function anglesFor(id, w, AF) {
  const b = w.reach > 45 ? 2 : w.reach > 34 ? 1 : 0, set = new Set(), of = (f) => (HEADED.has(w.type) && f.angH !== undefined ? f.angH : f.ang[b]);   // a great axe or hammer is held clear of the floor by its head
  for (const st of [...STANCES, 'link']) for (const f of AF[`${w.anim}_${st}`] || []) if (of(f) >= 0) set.add(of(f));
  if (w.anim === 'crush') for (const name of ['crush_stand', 'crush_crouch']) { const f = AF[name][LANDS_AT]; set.add(landing(Math.floor(f.hand[1]), (ai) => lowest(id, ai), of(f))); }   // where it comes to rest on the stone
  if (w.tech === 'hurl') for (let ai = 0; ai < 40; ai += 5) set.add(ai);   // the Gyre art throws it end over end: eight angles evenly round, so the turn never hitches
  return [...set].sort((a, b) => a - b);
}
// everything one weapon puts in its pack
function weaponSprites(id, AF) {
  const w = WEAPONS[id], out = [], hit = {}, T = (F, q) => [q[0] + F.ox, q[1] + F.oy];
  if (w.anim === 'bow') {
    for (const st of STANCES) (AF[`bow_${st}`] || []).forEach((f, i) => {
      const F = new Frame(176, 176, 88, 88), u = ANGLES[f.pose.wi].u, n = [u[1], -u[0]], h = [F.ox + 0.5, F.oy + 0.5];
      const pull = f.pose.bow === 'draw' ? [F.ox + 0.5 + Math.floor(f.handF[0]) - Math.floor(f.hand[0]), F.oy + 0.5 + Math.floor(f.handF[1]) - Math.floor(f.hand[1])] : null;
      F.part((L) => { bowShape(L, w, h, u, n, 1, pull, f.pose.bow === 'draw' || f.pose.bow === 'nock'); glove(L, h, u, n); }); F.finish({ selout: false }); strings(F.img);
      out.push([`b_${id}_${st}_${i}`, F.img, F.ox, F.oy]);
    });
  } else for (const ai of anglesFor(id, w, AF)) { const F = weaponFrame(id, ai); out.push([`w_${id}_${ai}`, F.img, F.ox, F.oy]); }
  if (w.cls === 'whip') {
    hit[id] = {};
    for (const st of STANCES) { const name = `whip_${st}`; hit[id][name] = {}; (AF[name] || []).forEach((f, i) => {
      if (!f.pose.lash) return; const img = new Img(f.F.w + 160, f.F.h + 30), q = T(f.F, [Math.floor(f.hand[0]) + 0.5, Math.floor(f.hand[1]) + 0.5]);
      const cells = lashCells([q[0] + 80, q[1] + 30], f.pose, w.lash, f.F.oy + 30 - 2); if (w.cls === 'whip' && w.type === 'chain') { const fl = f.F.oy + 28, N = cells.length; for (let k = Math.max(0, N - 7); k < N; k++) if (cells[k][1] > fl - 3) cells[k] = [cells[k][0], Math.min(cells[k][1], fl - Math.round((2 * (k - N + 7)) / 6))]; }   // a ball at the end lies ON the floor, not in it
      lashLine(img, cells, w, INK, f.pose.crack, TR); if (f.pose.streak) lashStreak(img, cells);
      const o = { ox: f.F.ox + 80, oy: f.F.oy + 30 }; out.push([`t_${id}_${st}_${i}`, img, o.ox, o.oy]);
      if (f.pose.hit) hit[id][name][i] = fromArm(boxOf(img, o, 2));
    }); }
  }
  let fly = 0;
  if (w.cls === 'throw' && !w.legacy) {                      // (the road's two fly with their old art, in the gear atlas)
    const spin = flyCount(w), [fw, fh, fx, fy] = flyBox(w);
    for (let k = 0; k < spin; k++) { const F = new Frame(fw, fh, fx, fy); F.part((L) => flyFrame(L, w, [fx + 0.5, fy + 0.5], k)); F.finish({ selout: false }); out.push([`fly_${id}_${k}`, F.img, fx, fy]); }
    fly = spin;
  }
  if (w.type === 'bow' || w.type === 'crossbow') { const F = new Frame(40, 20, 30, 10); F.part((L) => shotShape(L, w, [30.5, 10.5])); F.finish({ selout: false }); out.push([`shot_${id}_0`, F.img, 30, 10]); }
  return { out, hit: hit[id], fly };
}
const area = (img) => { const b = img.bounds(); return b ? (b.w + 1) * (b.h + 1) : 0; };

// filter 'arms_<type>': that kind's sheets alone (no icons)
export function bakePack({ filter = '' } = {}) {
  const one = /^arms_/.test(filter) && filter !== 'arms_icons' ? filter.slice(5) : null;
  const AF = attackFrames(), packs = [], icons = new Atlas(1024), seen = new Map(), shapes = new Map(), keys = new Set();
  for (const type of TYPE_IDS) {
    if (one && type !== one) continue;
    const ids = Object.keys(WEAPONS).filter((id) => WEAPONS[id].type === type), chunks = []; let cur = null;
    for (const id of ids) {
      const s = weaponSprites(id, AF), a = s.out.reduce((t, [, img]) => t + area(img), 0);
      if (!cur || cur.area + a > 760000) { cur = { area: 0, list: [] }; chunks.push(cur); }
      cur.area += a; cur.list.push([id, s]);
    }
    chunks.forEach((ch, ci) => {
      const atlas = new Atlas(1024), meta = { arms: [], hit: {}, fly: {} };
      for (const [id, s] of ch.list) { meta.arms.push(id); for (const [key, img, ox, oy] of s.out) atlas.add(key, img, { ox, oy }); if (s.hit) meta.hit[id] = s.hit; if (s.fly) meta.fly[id] = s.fly; }
      packs.push({ name: `arms_${type}${chunks.length > 1 ? ci + 1 : ''}`, atlas, meta });
    });
  }
  if (one) return packs;
  // icons, and the proof that no two weapons look alike: every picture differs, and every outline differs within a kind
  const clash = [];
  for (const id of Object.keys(WEAPONS)) {
    const img = iconImg(id), h = Buffer.from(img.d.buffer).toString('base64'), w = WEAPONS[id];
    if (seen.has(h)) throw new Error(`the icons of ${id} and ${seen.get(h)} are the same picture`);
    seen.set(h, id); icons.add(`i_${id}`, img, { ox: 0, oy: 0 });
    const k = iconKey(id); if (keys.has(k)) throw new Error(`two weapons are made of the same parts: ${k}`); keys.add(k);
    const sil = w.type + ':' + Array.from(img.d, (c) => (c >>> 24 ? 1 : 0)).join(''); if (shapes.has(sil)) clash.push(`${id}~${shapes.get(sil)}`); else shapes.set(sil, id);
  }
  const names = new Set(Object.values(WEAPONS).map((w) => w.name));
  if (names.size !== Object.keys(WEAPONS).length) throw new Error('two weapons share a name');
  console.log(`arms: ${Object.keys(WEAPONS).length} weapons, ${names.size} names, ${seen.size} distinct icons, ${keys.size} distinct part lists; ${clash.length} icon outlines shared within a kind (told apart by their colours and inner detail)`);
  packs.push({ name: 'arms_icons', atlas: icons, meta: {} });
  return packs;
}

if (process.argv[1] && process.argv[1].endsWith('packs/arms.mjs')) {
  const type = process.argv[2] || 'sword', out = process.argv[3] || '/tmp/out/arms.png', sc = +(process.argv[4] || 3), AF = attackFrames();
  const ids = type === 'all' ? TYPE_IDS.flatMap((t) => Object.keys(WEAPONS).filter((id) => WEAPONS[id].type === t && !WEAPONS[id].legacy).filter((_, i) => i % 11 === +(process.env.PH || 0)).slice(0, 3)) : Object.keys(WEAPONS).filter((id) => WEAPONS[id].type === type || id === type), list = [];
  const cw0 = Math.max(...ids.map((id) => (WEAPONS[id].reach > 40 ? 150 : 96)));
  for (const id of ids) {
    const w = WEAPONS[id], big = w.reach > 40 ? 1 : 0;
    const F0 = w.anim === 'bow' ? null : weaponFrame(id, 0), F5 = weaponFrame(id, w.anim === 'bow' ? 0 : 5), ic = iconImg(id);
    const cw = cw0, img = new Img(cw, 76); img.rect(0, 0, cw, 76, C('#2b2840'));
    if (F0) img.blit(F0.img, 6 - F0.ox + (w.anim === 'crush' || w.cls === 'whip' ? 6 : 0), 20 - F0.oy);
    img.blit(F5.img, (big ? 52 : 30) - F5.ox, 68 - F5.oy); img.blit(ic, cw - 20, 2);
    if (w.cls === 'throw') { const [fw, fh, fx, fy] = flyBox(w); for (let k = 0; k < Math.min(4, flyCount(w)); k++) { const F = new Frame(fw, fh, fx, fy); F.part((L) => flyFrame(L, w, [fx + 0.5, fy + 0.5], k * (flyCount(w) > 4 ? 2 : 1))); F.finish({ selout: false }); img.blit(F.img, cw - 76 + k * 16 - fx, 40 - fy); } }
    if (w.anim === 'bow') { const AFb = AF.bow_stand; AFb.slice(0, 3).forEach((f, i) => { const s = weaponSprites(id, AF).out.find(([k]) => k === `b_${id}_stand_${i}`); img.blit(s[1], 40 + i * 26 - s[2], 50 - s[3]); }); }
    list.push({ img, ox: 0, oy: 0 });
  }
  const cols = Math.max(1, Math.floor(1500 / list[0].img.w));
  sheet(list, { cols, cell: [list[0].img.w + 2, 78], origin: [0, 0] }).save(out, sc);
  console.log(type, ids.length, '->', out);
}

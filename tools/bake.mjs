// Bakes every sprite sheet and room layer the game loads:  node tools/bake.mjs
// Output goes to assets/ (PNG atlases + JSON). Room layers are cut into strips no wider than 1024 px so
// phones never have to hold one huge texture.
import fs from 'node:fs'; import { spawnSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
import { Img, Atlas, C } from './art/px.mjs';
import { writeHero } from './art/hero.mjs';
import {finishSheet} from './art/foes/_relief.mjs';
import { bakeZombies } from './art/zombie.mjs';
import { bakeProps } from './art/props.mjs';
import { paintRoad } from './art/road.mjs';
import { paintHall, hallFar } from './art/hall.mjs';
import { bakeIcon } from './art/icon.mjs';
import { bakeTiles, bakeGates } from './art/tiles.mjs';
import { bakeDoors } from './art/door.mjs';
import { KINDS, GEN, leafOf, leafKey } from '../src/doorkinds.js';
import { bakeWoods, bakeWoodsSky, skyMeta } from './art/woods.mjs';
import { bakeTownSky } from './art/town_sky.mjs';
import { SKIES as CITY_SKY } from './art/phobos/skyline.mjs';
import * as V from './art/env.mjs';
import { ENV as E, ZOMBIE as ZR, HERO as HR, ARMS as AR, FOLK as FK, FOES_GARRISON as FG } from './art/palette.mjs';
import { bakePacks } from './bake_packs.mjs';
import { BACKDROPS } from './art/undercroft_bg.mjs';
import { ROOMS } from '../src/rooms.js';
import { TOWN_ROOMS } from '../src/town.js';
import '../src/phobos.js';   // the City State of Phobos: its hand-made gate room joins ROOMS
import { paintGate } from './art/phobos/gate.mjs';
import { phobosSkies } from './art/phobos/sky.mjs';
import { bakeTitle } from './art/title.mjs';
import { waved } from './art/cloth.mjs';

const out = 'assets';
fs.mkdirSync(`${out}/sprites`, { recursive: true }); fs.mkdirSync(`${out}/rooms`, { recursive: true }); fs.mkdirSync(`${out}/sky`, { recursive: true });
const data = { atlases: {}, rooms: {}, sky: {} }, STRIP = 1024;
const saveAtlas = (name, atlas, extra) => { const b = atlas.build(); if (name === 'zombie') { finishSheet(b.img,b.frames,extra.kinds); finishSheet(b.img,b.frames,extra.techniques); } b.img.save(`${out}/sprites/${name}.png`); data.atlases[name] = { src: `sprites/${name}.png`, frames: b.frames, ...extra }; console.log(name, b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames'); };

writeHero(data, out);   // hero and hero_moves (his flourishes, lazy), indexed, each with its cloth map: where on his coat each pixel lies (src/coat.js)
const zom = bakeZombies(); saveAtlas('zombie', zom.atlas, { kinds: zom.meta, techniques: zom.techniques });
const props = bakeProps(); saveAtlas('props', props.atlas, props.meta);
// the doors the game turns on their hinges (src/doors.js): one leaf for every kind and size any doorway of any room
// asks for (src/doorkinds.js), its edge and its face in three light bands. Generated rooms are built here to be asked.
{ await import('../src/castle.js'); await import('../src/woods.js');
  const want = new Map();
  for (const r of Object.values(ROOMS)) { if (r.gen && r.at) r.at(0, 0); for (const d of r.doors) { const l = leafOf(r, d); if (l) want.set(leafKey(l) + (l.frame || ''), l); } }
  for (const k of Object.keys(KINDS)) want.set(`${k}_${GEN.D}x${GEN.H}`, { kind: k, D: GEN.D, H: GEN.H });   // every kind at the common size, used yet or not
  const doors = bakeDoors([...want.values()]); saveAtlas('door', doors.atlas, doors.meta); }
// gear icons, spell effects and things thrown; then the familiars
for (const [name, file, fn] of [['gear', './art/gear.mjs', 'bakeGear'], ['fam', './art/familiars.mjs', 'bakeFamiliars']]) { if (!fs.existsSync(new URL(file, import.meta.url))) { console.log('(no ' + file + ' yet)'); continue; } const m = await import(file), r = m[fn](); saveAtlas(name, r.atlas, r.meta); }
// the generated castle: a tileset per area, and the gates and fittings every area shares
for (const [th, t] of Object.entries(bakeTiles())) saveAtlas('tiles_' + th, t.atlas, t.meta);
{ const g = bakeGates(); saveAtlas('gates', g.atlas, g.meta); }
// the Gallowswood (src/woods.js): its ground, trees and camp, and the cave and crypt under it
for (const [th, t] of Object.entries(bakeWoods())) saveAtlas('tiles_' + th, t.atlas, t.meta);

// Each candle's light pool is a patch over the back and tiles layers, shown only while that candle burns:
// frames <room>_<n>_<layer> in the `pools` atlas, and rooms[id].pools = [{ at: [candle x, y], x, y, back, tiles }].
const pools = new Atlas(1024), poolMeta = {};
const layers = (id, painted) => {
  const r = { w: painted.back.w, h: painted.back.h, layers: {}, lights: painted.lights || [], pools: [], ...(painted.smoke ? { smoke: painted.smoke } : {}), ...(painted.air ? { air: painted.air } : {}) };
  const candles = ROOMS[id].ents.filter((e) => e.type === 'candle');
  (painted.pools || []).forEach((p, n) => { const o = { at: [candles[n].x, candles[n].y], x: p.x, y: p.y };
    for (const [k, im] of Object.entries(p.layers)) { o[k] = `${id}_${n}_${k}`; pools.add(o[k], im, { ox: 0, oy: 0 }); }
    r.pools.push(o); });
  for (const k of ['back', 'tiles', 'front']) { r.layers[k] = []; for (let x = 0; x < painted[k].w; x += STRIP) { const w = Math.min(STRIP, painted[k].w - x), im = painted[k].crop(x, 0, w, painted[k].h); const f = `rooms/${id}_${k}_${x / STRIP}.png`; if (!im.bounds()) { fs.rmSync(`${out}/${f}`, { force: true }); r.layers[k].push(null); continue; } im.save(`${out}/${f}`); r.layers[k].push(f); } }
  // the cloth of its flags out of doors, to wave (tools/art/cloth.mjs, src/flags.js): each piece as painted and what lies
  // under it, side by side in one picture, rooms[id].cloth = { src, list: [[layer, x, y, w, h, u: the cloth, v: under]] }
  if (painted.cloth && painted.cloth.length) {
    const cl = painted.cloth, strip = new Img(cl.reduce((s, c) => s + 2 * (c.img.w + 1), 0), Math.max(...cl.map((c) => c.img.h))), list = []; let u = 0;
    const put = (im, at) => { for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++) strip.d[y * strip.w + at + x] = im.d[y * im.w + x]; };
    for (const c of cl) { put(c.img, u); put(c.under, u + c.img.w + 1); list.push([c.layer, c.x, c.y, c.img.w, c.img.h, u, u + c.img.w + 1]); u += 2 * (c.img.w + 1); }
    strip.save(`${out}/rooms/${id}_cloth.png`); r.cloth = { src: `rooms/${id}_cloth.png`, list };
  } else fs.rmSync(`${out}/rooms/${id}_cloth.png`, { force: true });
  data.rooms[id] = r; console.log('room', id, r.w, 'x', r.h, painted.cloth && painted.cloth.length ? `(${painted.cloth.length} flags in the wind)` : '');
};
layers('road', paintRoad(ROOMS.road));
layers('hall', paintHall(ROOMS.hall));
layers('phobos_gate', waved(() => paintGate(ROOMS.phobos_gate)));   // the Gate of Phobos, seen from outside (its flags' cloth apart too, to wave)
// (the pools atlas is written once every room is painted, below)
// the library, and the librarian behind his desk (the npc atlas: frames <who>_<i>, timing in who[<who>])
if (fs.existsSync(new URL('./art/library.mjs', import.meta.url))) {
  const m = await import('./art/library.mjs'); layers('library', m.paintLibrary(ROOMS.library));
  if (m.librarianFrames) { const L = m.librarianFrames(), a = new Atlas(256); L.frames.forEach((im, i) => a.add('librarian_' + i, im, { ox: L.ox, oy: L.oy })); saveAtlas('npc', a, { who: { librarian: { n: L.frames.length, dur: L.dur } } }); }
}

// Bellmourn, where the journey starts (src/town.js, tools/art/bellmourn.mjs)
const town = await import('./art/bellmourn.mjs'); for (const id of TOWN_ROOMS) layers(id, waved(() => town.paintTown(ROOMS[id])));   // (the cloth of its flags out of doors apart too, to wave)

saveAtlas('pools', pools);

// the title screen's own pictures: the logo, its light and its fog (src/title.js loads them by name, before art.json)
for (const [k, im] of Object.entries(bakeTitle())) { im.save(`${out}/title/${k}.png`); console.log('title', k, im.w, 'x', im.h); }

const sky = (name, img, o) => { img.save(`${out}/sky/${name}.png`); data.sky[name] = { src: `sky/${name}.png`, w: img.w, h: img.h, ...o }; };
sky('night', V.sky(512, 288), {}); // flat bands, the moon and the one cloud that crosses it
sky('clouds', V.clouds(512, 60, V.CLOUDS.near), {});
sky('clouds2', V.clouds(512, 130, V.CLOUDS.far, { lift: -1 }), {});
sky('mountains', V.mountains(512, 96, 3), {});
sky('castle', V.farCastle(), {});
sky('firs_far', V.treeline(512, 110, 11, { ramp: [E.sky[1], E.sky[2], E.sky[3], E.sky[4]], base: 1, gap: 11, hMin: 18, hVar: 20, ground: 34, mist: 26 }), {});
sky('firs_near', V.treeline(512, 130, 23, { ramp: E.leaf, base: 1, gap: 22, hMin: 44, hVar: 44, ground: 16, roll: 5 }), {});
sky('nave', hallFar(), {});
for (const [k, im] of Object.entries(bakeTownSky())) sky(k, im, { lazy: true });   // Bellmourn's hill, its minster and the nearer roofs (src/town.js names them)
for (const [k, im] of Object.entries(bakeWoodsSky())) sky(k, im, skyMeta(k));   // the night wood, far to near, and the trunks before it
for (const [k, paint] of Object.entries(CITY_SKY)) sky(k, paint(), { lazy: true });   // the city of Phobos over its own walls (src/nightsky.js phobosSky)
for (const [n, img] of phobosSkies()) sky(n, img, {});   // the city's skyline: its wall, the castle over it, each district's roofs

// the game's icon: Straker against the moon (browser tab, home screen, installed app)
fs.mkdirSync(`${out}/icon`, { recursive: true }); console.log('icon', bakeIcon(`${out}/icon`).join(' '));

// the packs (foes, bosses, arms, spell effects), loaded only when the game wants them: tools/bake_packs.mjs
// the Undercroft's ten full-screen backdrops (640 x 360, painted art for its rooms; tools/art/undercroft_bg.mjs)
for (const [k, , fn] of BACKDROPS) fn().save(`${out}/backdrops/undercroft_${k}.png`);
await bakePacks(data, out);
// the rooms painted whole, each its own picture (tools/art/rooms.mjs names their painters)
if (spawnSync(process.execPath, [fileURLToPath(new URL('./bake_rooms.mjs', import.meta.url))], { stdio: 'inherit' }).status) process.exit(1);
// the master ramps, for the game's own recolours (the risen dead in each area's colours)
const hex = (c) => '#' + [c & 255, (c >> 8) & 255, (c >> 16) & 255].map((v) => v.toString(16).padStart(2, '0')).join('');
const ramps = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => Array.isArray(v) && v.every((c) => typeof c === 'number')).map(([k, v]) => [k, v.map(hex)]));
data.palette = { ZOMBIE: ramps(ZR), ENV: ramps(E), HERO: ramps(HR), ARMS: ramps(AR), FOLK: ramps(FK), GARRISON: ramps(FG) };   // HERO and ARMS: the scarves' dyes (src/kit.js); FOLK and GARRISON with them: the coats and boots of his harness (src/coat.js)
fs.writeFileSync(`${out}/art.json`, JSON.stringify(data));
const total = fs.readdirSync(out, { recursive: true }).filter((f) => /\.(png|json)$/.test(f)).reduce((s, f) => s + fs.statSync(`${out}/${f}`).size, 0);
console.log('assets:', (total / 1024).toFixed(0), 'KB');

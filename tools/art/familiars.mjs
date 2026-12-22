// The familiars: the two dozen small things that keep him company (FAMILIARS in src/gear.js). All face right, all lit by the moon
// from the upper left, all in the master ramps under a full ink line, so each one reads against night sky and hall wall alike.
// Each is drawn in tools/art/fams/: birds.mjs (bat, raven, owl), wings.mjs (imp, gargoyle, moth, fairy), things.mjs (scythe,
// grimoire, lantern, bell and the first oathblade), spirits.mjs (ghost, wisp, skull, eye, doll), beasts.mjs (hound, cat, toad),
// crawlers.mjs (skeleton, spider, serpent, hand); fx.mjs holds what their moves leave behind. No frame is a bitmap turned or scaled.
//   a creature is { frames (its loop), dur (ticks a frame), acts: { <name>: { frames, dur } }, stride?, icon }
//   `stride` is how far a walker goes in one round of its loop: src/familiars.js runs the loop on the ground it has covered
//   acts are the poses of its moves (dive, bite, cry, cast, pounce, spit, web, grasp, hammerfall) and, for a walker, `idle`, the
//   `crouch` it gathers itself and lands in, and its `run`, a gait of longer strides (its own `stride`) for speeds over 1.6 a tick
import { Img, Atlas, sheet } from './px.mjs';
import { FAMS } from './fams/index.mjs';
import { FXS, REF } from './fams/fx.mjs';
import { OX, OY, GY } from './fams/_kit.mjs';

// the order of src/gear.js FAMILIARS (kept here so the bake does not load game code)
const ORDER = ['sword', 'scythe', 'bat', 'skeleton', 'raven', 'owl', 'ghost', 'wisp', 'fairy', 'imp', 'skull', 'eye', 'grimoire', 'lantern', 'moth', 'spider', 'serpent', 'toad', 'hound', 'cat', 'gargoyle', 'bell', 'hand', 'doll'];
const hex = (c) => '#' + [0, 8, 16].map((s) => ((c >>> s) & 255).toString(16).padStart(2, '0')).join('');

export function bakeFamiliars() {
  const atlas = new Atlas(1024), meta = { fams: {}, fx: { ramp: REF.map(hex), n: {} } }, preview = [];
  for (const id of ORDER) { const d = FAMS[id], ground = !!d.stride, o = { ox: OX, oy: ground ? GY : OY }; let w = 0, h = 0;
    const add = (name, img, i) => { atlas.add(name, img, o); preview.push({ id, i, img, ...o }); };
    d.frames.forEach((img, i) => { const b = img.bounds(); w = Math.max(w, b.w); h = Math.max(h, b.h); add(`${id}_${i}`, img, i); });
    const acts = {}; for (const [a, v] of Object.entries(d.acts || {})) { acts[a] = { n: v.frames.length, dur: v.dur, ...(v.stride ? { stride: v.stride } : {}) }; v.frames.forEach((img, i) => add(`${id}_${a}_${i}`, img, a + i)); }
    atlas.add(`icon_${id}`, d.icon, { ox: 0, oy: 0 }); preview.push({ id, i: 'icon', img: d.icon, ox: 0, oy: 0 });
    meta.fams[id] = { n: d.frames.length, dur: d.dur, w, h, ground, ...(ground ? { stride: d.stride } : {}), acts }; }
  for (const [k, L] of Object.entries(FXS)) { meta.fx.n[k] = L.length; L.forEach((img, i) => atlas.add(`fx_${k}_${i}`, img, { ox: OX, oy: GY })); }
  return { atlas, meta, preview };
}

// OUT=<png> SC=<scale> node tools/art/familiars.mjs [night|hall]: a row for each: its loop, its acts, its icon
if (process.argv[1] && process.argv[1].endsWith('familiars.mjs')) {
  const { atlas, meta, preview } = bakeFamiliars(), built = atlas.build(), cols = Math.max(...ORDER.map((id) => preview.filter((q) => q.id === id).length)), cells = [], blank = { img: new Img(1, 1), ox: 0, oy: 0 };
  for (const id of ORDER) { const fr = preview.filter((q) => q.id === id), g = meta.fams[id].ground; for (let i = 0; i < cols; i++) { const f = fr[i]; cells.push(!f ? blank : f.i === 'icon' ? { img: f.img, ox: 8, oy: 8 } : { img: f.img, ox: f.ox, oy: f.oy - (g ? 14 : 0) }); } }
  const bg = process.argv[2] === 'hall' ? ['#201224', '#321c30'] : process.argv[2] === 'night' ? ['#0d0e28', '#14173a'] : ['#14173a', '#321c30'];
  sheet(cells, { cols, cell: [52, 50], origin: [26, 26], bg }).save(process.env.OUT || '/tmp/out/fam_sheet.png', +(process.env.SC || 2));
  console.log('familiars', ORDER.length, 'sprites', Object.keys(built.frames).length, 'atlas', built.img.w, built.img.h, ORDER.map((id) => `${id}:${meta.fams[id].n}`).join(' '));
}

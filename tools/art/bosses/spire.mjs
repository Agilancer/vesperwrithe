// Velscour, the Dark Lord, boss of the Throne Spire (src/bosses/spire.js): the last fight. Two bodies, two atlases.
// boss_spire (this file's bake): the Lord, a demon king in plum-black plate and a great violet cloak with a sword of
// black glass (painted in _spire_lord.mjs: every clip of the man but his end), his throne whole and burst, the sword
// standing by itself, and the black glass and the fire of the first phase (lances, the spikes that stand of them, the
// seams where a pillar will come up, the pillars).
// boss_spire_unbound (tools/art/packs/spire.mjs, through bakeTwo here): Velscour Unbound, the giant of black glass, in pieces
// the game moves (_spire_unbound.mjs: the trunk, the head, the hands, the fire he stands in, the crowns of glass his
// fists tear up, his gaze's fire, the burning ends of the hall), and the man's last clips, when he falls out of it.
// A frame whose stone has cracked is laid over the whole one as <frame>k (only what the cracking changed).
//   node tools/art/bosses/spire.mjs [outDir]   writes contact sheets of both
import { Img, Atlas } from '../px.mjs';
import { contact } from './_kit1.mjs';
import { anims, endAnims, drawLord } from './_spire_lord.mjs';
import * as U from './_spire_unbound.mjs';

const ID = 'spire';
// every clip's frames into the atlas (a pose painted once however many clips hold it), with the points the module reads
function clips(B, A, prefix) {
  const seen = new Map(); let n = 0; B.meta.kinds[ID] = B.meta.kinds[ID] || {};
  for (const [name, an] of Object.entries(A)) {
    const m = (B.meta.kinds[ID][name] = { frames: [], dur: an.frames.map((q) => q.dur), loop: !!an.loop }), pts = {};
    an.frames.forEach((fr, i) => {
      const key = JSON.stringify(fr.p); let hit = seen.get(key);
      if (!hit) { const r = drawLord(fr.p), k = `${prefix}${n++}`; if (r.reach > 0.8) console.log(`  ${name} ${i}: a hand is ${r.reach.toFixed(1)} px short of the grip`); B.atlas.add(k, r.img, { ox: r.ox, oy: r.oy }); hit = { key: k, img: r.img, ox: r.ox, oy: r.oy, pts: r.pts }; seen.set(key, hit); }
      m.frames.push(hit.key); B.preview.push({ img: hit.img, ox: hit.ox, oy: hit.oy, anim: name, i });
      for (const [pn, q] of Object.entries(hit.pts)) (pts[pn] || (pts[pn] = new Array(an.frames.length).fill(0)))[i] = [Math.round(q[0]), Math.round(q[1])];
    });
    m.pt = pts; if (an.extra) Object.assign(m, an.extra);
  }
}
const still = (B, name, F, lab = name) => { const img = F.img || F, ox = F.ox ?? img.w >> 1, oy = F.oy ?? img.h - 1; B.atlas.add(name, img, { ox, oy }); B.preview.push({ img, ox, oy, anim: lab, i: '' }); };
// a piece whole, and beside it only what the cracking changed
function cracked(B, name, whole, crk) { still(B, name, whole); const ov = new Img(whole.img.w, whole.img.h); for (let j = 0; j < ov.d.length; j++) if (crk.img.d[j] !== whole.img.d[j] && crk.img.d[j] >>> 24) ov.d[j] = crk.img.d[j]; B.atlas.add(name + 'k', ov, { ox: whole.ox, oy: whole.oy }); }
function shared(B) {   // what both bodies' fights draw
  for (let f = 0; f < 2; f++) still(B, 'rune' + f, U.rune(f), 'rune');
  for (let k = 0; k < 4; k++) still(B, 'chip' + k, U.chip(k), 'chip');
  for (let f = 0; f < 2; f++) { const im = U.glint(f); B.atlas.add('glint' + f, im, { ox: 8, oy: 8 }); }
  for (let k = 0; k < 3; k++) { const im = U.mote(k); B.atlas.add('mote' + k, im, { ox: 4, oy: 5 }); }
  for (let f = 0; f < 3; f++) still(B, 'sword' + f, U.swordStill(2 - f), 'sword');
  for (let f = 0; f < 3; f++) { const im = U.stump(f); B.atlas.add('stump' + f, im, { ox: im.w >> 1, oy: im.h - 1 }); }
}
export function bake() {
  const B = { atlas: new Atlas(2048), meta: { kinds: {} }, preview: [] };
  clips(B, anims(), 'vl_');
  still(B, 'throne', U.throne(false)); still(B, 'throneB', U.throne(true));
  for (let i = 0; i < 16; i++) still(B, 'gs' + i, U.lance(90 - i * 22.5), 'lance');   // gs0 flies along +x, then round by the clock (y down)
  for (const v of [0, 1]) { still(B, 'spike' + v, U.spike(v), 'spike'); still(B, 'spike' + v + 'l', U.spike(v, { lit: 1 }), 'spike'); [0.3, 0.6, 0.9].forEach((k, i) => still(B, `spike${v}b${i}`, U.spike(v, { k }), 'spike breaks')); }
  for (let k = 0; k < 4; k++) { const im = U.pillar(k); B.atlas.add('pillar' + k, im, { ox: im.w >> 1, oy: im.h - 1 }); B.preview.push({ img: im, ox: im.w >> 1, oy: im.h - 1, anim: 'pillar', i: k }); }
  shared(B); B.meta.kinds[ID]._relief = false;
  return B;
}
export function bakeTwo() {
  const B = { atlas: new Atlas(2048), meta: { kinds: {} }, preview: [] };
  clips(B, endAnims(), 've_');
  // the trunk, keyed (TRUNK in _spire_unbound.mjs): each key whole and its cracks beside it; where its stumps and its
  // head sit goes with the stand-in clips below, for the game to hang the arms and set the head
  const tr = {};
  for (const [key, o] of Object.entries(U.TRUNK)) { const dying = key.startsWith('die'), T = U.torso(key, dying ? 2 : 0); tr[key] = { l: o.lean || 0, h: (o.hunch || 0) - (o.br || 0), s: T.sh };
    if (dying) still(B, 't_' + key, T, 'trunk'); else cracked(B, 't_' + key, T, U.torso(key, 1)); }
  for (const [tn, t] of [['l', -1], ['c', 0], ['r', 1]]) for (const [n, jaw, eyes] of [['a', 0, 0], ['b', 0, 1], ['g', 3, 2]]) cracked(B, 'h' + tn + n, U.head(jaw, eyes, 0, t), U.head(jaw, eyes, 1, t));
  for (const [n, jaw, eyes] of [['hr0', 6, 1], ['hr1', 11, 1], ['hr2', 15, 1], ['hb0', 7, 3], ['hb1', 10, 3]]) cracked(B, n, U.head(jaw, eyes, 0, 0), U.head(jaw, eyes, 1, 0));
  for (const [n, jaw, turn] of [['hb2', 14, -1], ['hb3', 5, 1]]) cracked(B, n, U.head(jaw, 3, 0, turn), U.head(jaw, 3, 1, turn));   // blinded on the dais: the head grinds from side to side and the jaw works
  still(B, 'hd', U.head(15, 3, 2, 0)); still(B, 'hL', U.headHalf(-1)); still(B, 'hR', U.headHalf(1));
  const wrist = {}; for (const k of ['open0', 'open1', 'clench', 'fist', 'squash', 'flat', 'limp']) { const H = U.hand(k, 0); wrist[k] = Math.round(H.wrist); cracked(B, 'hand_' + k, H, U.hand(k, 1)); }
  if (process.env.WRIST) console.log('wrist heights', JSON.stringify(wrist));
  for (let sz = 0; sz < 3; sz++) for (let i = 0; i < 24; i++) { const F = U.shard(sz, i * 15); B.atlas.add(`sh${sz}_${i}`, F.img, { ox: F.ox, oy: F.oy }); }
  for (let i = 0; i < 6; i++) still(B, 'frag' + i, U.fragment(i), 'fragment');
  for (let f = 0; f < 4; f++) { const im = U.skirt(f); B.atlas.add('fire' + f, im, { ox: im.w >> 1, oy: im.h - 1 }); }
  for (let f = 0; f < 3; f++) { let im = U.burn(f); B.atlas.add('burn' + f, im, { ox: im.w >> 1, oy: im.h - 1 }); im = U.edgeFire(f); B.atlas.add('edge' + f, im, { ox: im.w >> 1, oy: im.h - 1 }); }
  for (let f = 0; f < 2; f++) still(B, 'scorch' + f, U.scorch(f), 'scorch');
  still(B, 'crown', U.crown()); still(B, 'crownl', U.crown({ lit: 1 })); [0.34, 0.67].forEach((r, i) => still(B, 'crownr' + i, U.crown({ rise: r }), 'crown rises')); [0.3, 0.6, 0.9].forEach((k, i) => still(B, 'crownb' + i, U.crown({ k }), 'crown breaks'));
  still(B, 'throneB', U.throne(true));
  // the giant is pieces the game moves, not clips: these stand in for its moves (the game plays one while a move
  // lasts and draws none of it), so that the review tools can name and film them
  for (const [n, k] of [['wait', 4], ['unbind', 16], ['slam', 16], ['sweep', 16], ['beam', 16], ['blind', 20], ['clap', 16], ['crack', 8], ['shatter', 12]]) B.meta.kinds[ID][n] = { frames: Array(k).fill('t_idle0'), dur: 12, loop: n === 'wait', tr };
  shared(B); B.meta.kinds[ID]._relief = false;
  return B;
}

if (process.argv[1] && process.argv[1].endsWith('bosses/spire.mjs')) {
  const out = (process.argv[2] || process.env.OUT || '/tmp/out').replace(/\/$/, '');
  for (const [nm, B] of [['boss_spire', bake()], ['boss_spire_unbound', bakeTwo()]]) { const b = B.atlas.build(); console.log(nm, b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames'); contact(B.preview, { cols: 8, cell: [300, 250], origin: [130, 226], title: nm }).save(`${out}/${nm}.png`, 1); }
}

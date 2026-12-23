// The moving engines of the castle and the city (src/gins.js: what he rides, what hurts, what moves him), one lazy pack: every
// deck, chain, weight, press, jet and lamp in the stuffs of the places they stand in. Painted by tools/art/gins/ (its _kit.mjs
// has the stuffs). Bake: node tools/bake_packs.mjs gins. A new skin is a line in KIT, its DECK, and a colour in src/gins.js.
import { Atlas } from '../px.mjs';
import { SKINS } from '../gins/_kit.mjs';
import * as D from '../gins/decks.mjs';
import * as P from '../gins/parts.mjs';
import * as F from '../gins/floors.mjs';
import * as H from '../gins/hurts.mjs';
import * as A from '../gins/air.mjs';
import * as K from '../gins/derrick.mjs';

// the same picture is kept once: a second name for it points at the first
class Once extends Atlas {
  constructor(w) { super(w); this.seen = new Map(); this.also = []; }
  add(name, img, meta) { const b = img.bounds() || { x: 0, y: 0, w: 1, h: 1 }, c = img.crop(b.x, b.y, b.w, b.h), k = c.w + 'x' + c.h + ':' + Buffer.from(c.d.buffer).toString('base64'), of = this.seen.get(k); if (of) { this.also.push([name, of, (meta.ox ?? 0) - b.x, (meta.oy ?? 0) - b.y]); return this; } this.seen.set(k, name); return super.add(name, img, meta); }
  build() { const b = super.build(); for (const [n, of, ox, oy] of this.also) b.frames[n] = { ...b.frames[of], ox, oy }; return b; }
}
const N = (n) => Array.from({ length: n }, (_, i) => i);
export function frames() {
  const L = [], put = (n, f) => L.push([n, f]);
  for (const s of SKINS) {
    for (const w of [1, 2, 3, 4, 5, 6]) { put(`deck_${s}_${w}`, D.deck(s, w)); put(`yoke_${s}_${w}`, P.yoke(s, w)); }
    for (const w of [2, 3, 4, 5]) put(`grate_${s}_${w}`, A.grate(s, w));
    for (const w of [3, 4, 5, 6]) put(`press_${s}_${w}`, H.press(s, w));
    for (const f of N(4)) { put(`pulley_${s}_${f}`, P.pulley(s, f)); put(`hub_${s}_${f}`, P.hub(s, f)); put(`belt_${s}_${f}`, A.belt(s, f)); put(`beltend_${s}_${f}`, A.beltend(s, f)); }
    for (const v of N(3)) { put(`spikes_${s}_${v}`, H.spikes(s, v)); put(`beam_${s}_${v}`, P.beamtile(s, v)); for (const q of N(3)) put(`slab_${s}_${v}_${q}`, F.slab(s, v, q)); }
    for (const v of N(2)) put(`rail_${s}_${v}`, P.rail(s, v));
    for (const [n, f] of [['trolley', P.trolley], ['railend', P.railend], ['hanger', P.hanger], ['hangtop', P.hangtop], ['hangfoot', P.hangfoot], ['corbel', P.corbel], ['rim', P.rim], ['shackle', P.shackle], ['ram', H.ram], ['collar', H.collar], ['chute', H.chute], ['vent', A.vent], ['ventd', A.ventd], ['spout', A.spout]]) put(`${n}_${s}`, f(s));
  }
  for (const s of K.MASTS) { for (const v of N(3)) put(`mast_${s}_${v}`, K.mast(s, v)); for (const f of N(8)) put(`windlass_${s}_${f}`, K.windlass(s, f)); put('mastfoot_' + s, K.foot(s));
    for (const [d, q] of [['r', 1], ['l', -1]]) { put(`masthead_${s}${d}`, K.head(s, q)); put(`jibend_${s}${d}`, K.end(s, q)); put(`jibload_${s}${d}`, K.load(s, q)); for (const n of K.STRUTS) put(`strut_${s}_${n}${d}`, K.strut(s, n, q)); } }
  for (const s of ['oak', 'iron', 'green']) for (const w of [2, 3, 4, 5, 6]) put(`raft_${s}_${w}`, D.raft(s, w));
  for (const m of P.LINKS) for (const a of N(8)) for (const k of N(2)) put(`link_${m}_${a}_${k}`, P.link(m, a, k));
  for (const s of ['glass', 'light']) for (const w of [2, 3, 4, 5, 6]) for (const t of N(4)) put(`pane_${s}_${w}_${t}`, F.pane(s, w, t));
  for (const [k, f] of [['awning', F.awning], ['cap', F.cap], ['leaf', F.leaf], ['bellows', F.bellows]]) { for (const n of N(4)) put(`bounce_${k}_${n}`, f(n)); if (k !== 'awning') put('stem_' + k, F.stem(k)); }
  put('foot_cap', F.footing()); for (const k in H.BOB) put('bob_' + k, H.BOB[k]());
  put('knot', P.knot()); for (const k of N(5)) put('stakes_' + k, H.stakes(k));
  for (const k of N(2)) { put('slit_' + k, H.slit(k)); put('plate_' + k, H.plate(k)); put('cleat_' + k, A.cleat(k)); }
  put('dart', H.dart()); for (const f of N(8)) { put('roll_barrel_' + f, H.barrel(f)); put('roll_ball_' + f, H.roundshot(f)); }
  for (const s of A.STUFFS) { for (const f of N(6)) { put(`jet_${s}_${f}`, A.jet(s, f, 'u')); put(`jeth_${s}_${f}`, A.jet(s, f, 'h')); } for (const d of ['u', 'd', 'h']) for (const f of N(4)) { put(`tip_${s}_${d}_${f}`, A.tip(s, f, d)); put(`puff_${s}_${d}_${f}`, A.puff(s, f, d)); } }
  for (const k in A.LAMP) { for (const f of N(3)) put(`lamp_${k}_${f}`, A.LAMP[k](f)); put('wreck_' + k, A.WRECK[k]()); }
  return L;
}
export function bakePack() { const atlas = new Once(1024); for (const [n, f] of frames()) atlas.add(n, f.img, { ox: f.ox, oy: f.oy }); return [{ name: 'gins', atlas, meta: {}, lazy: true }]; }

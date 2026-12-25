import {companies} from './procession.js';
import {sentries} from './vigil.js';
// Every family of foes (one module each, the contract at the top of src/foes.js). Pure data and behaviour: the castle
// builder reads it in node too, so a family module imports nothing and gets every helper through F at run time.
import bones from './bones.js';
import spectres from './spectres.js';
import heads from './heads.js';
import gaol from './gaol.js';
import glutton from './glutton.js';
import { wakeFamilies } from './wake.js';
import { portentFamilies } from './portents.js';
import knights, { ironguard, sworn, regents, pestilence, oathbound } from './knights.js';
import servants from './servants.js';
import constructs from './constructs.js';
import mimics from './mimics.js';
import casters from './casters.js';
import bats from './bats.js';
import beasts from './beasts.js';
import razorbacks from './razorbacks.js';
import hellbrood from './hellbrood.js';
import silk from './silk.js';
import carapace from './carapace.js';
import moonfang from './moonfang.js';
import insects from './insects.js';
import plants from './plants.js';
import slimes from './slimes.js';
import deep from './deep.js';
import drakes from './drakes.js';
import demons from './demons.js';
import frost from './frost.js';
import sky from './sky.js';
import lycans from './lycans.js';
import ghouls from './ghouls.js';
import rogues from './rogues.js';
import merfolk from './merfolk.js';
import wisps from './wisps.js';
import cutpurses from './cutpurses.js';
import magi from './magi.js';
import citydead from './citydead.js';
import soldiery from './soldiery.js';
import lords from './lords.js';
import { REDONE } from './redo/index.js';

export const FAMILIES = {}, KINDS = {};
for (const f of [bones, spectres, heads, gaol, glutton, knights, ironguard, sworn, regents, pestilence, oathbound, servants, constructs, mimics, casters, bats, beasts, razorbacks, hellbrood, silk, carapace, moonfang, insects, plants, slimes, deep, drakes, demons, frost, sky,
  lycans, ghouls, rogues, merfolk, wisps, cutpurses, magi, citydead, soldiery, lords, ...wakeFamilies, ...portentFamilies, ...sentries,...companies]) {
  FAMILIES[f.id] = f;
  for (const [k, v] of Object.entries(f.kinds || {})) { if (KINDS[k]) throw new Error('foe kind ' + k + ' is in two families'); KINDS[k] = { ...v, family: f.id }; }
}
// A kind remade from scratch (src/foes/redo/<kind>.js) leaves its old family and stands as a family of its own, on a
// pack of its own (foe_rd_<kind>), with its old numbers under whatever it changes. A kind that is new altogether brings its
// numbers with it (`fresh`, with the family it is of kin to).
for (const m of REDONE) {
  const old = m.fresh || KINDS[m.kind]; if (!old) throw new Error('remade foe ' + m.kind + ' is not a kind');
  const fam = FAMILIES[old.family], id = 'redo_' + m.kind, { family, ...stats } = old; delete fam.kinds[m.kind];
  FAMILIES[id] = { ...m, id, name: m.name || fam.name, atlas: 'foe_rd_' + m.kind, kinds: { [m.kind]: { ...stats, was: old.family, ...(m.stats || {}), cloth: m.cloth, flame: m.flame } } };
  KINDS[m.kind] = { ...FAMILIES[id].kinds[m.kind], family: id };
  // What a foe is given by another (the Ward-weaver's ward: e.ward ticks, e.wardN blows turned) holds for a remade kind
  // whatever its own module does: the ward runs down each think, and turns a blow its own hit() has let through.
  const F0 = FAMILIES[id], think = m.think, hit = m.hit;
  F0.think = (e, F) => { if (e.ward > 0 && --e.ward <= 0) e.wardN = 0; if (think) think(e, F); };
  F0.hit = (e, dmg, a, F) => { const r = hit ? hit(e, dmg, a, F) : undefined; if (r === false) return false; if (e.wardN > 0) { e.wardN--; if (!e.wardN) e.ward = 0; F.spawnFx('burst', e.x, e.y - 30); F.sfx('tick'); return false; } return r; };
}
// the kinds that may walk an area's rooms, for the castle builder
export const kindsFor = (area) => Object.keys(KINDS).filter((k) => (KINDS[k].areas || []).includes(area) && KINDS[k].spawn !== 'place');

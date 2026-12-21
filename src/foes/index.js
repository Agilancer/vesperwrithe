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

export const FAMILIES = {}, KINDS = {};
for (const f of [bones, spectres, heads, gaol, glutton, knights, ironguard, sworn, regents, pestilence, oathbound, servants, constructs, mimics, casters, bats, beasts, razorbacks, hellbrood, silk, carapace, moonfang, insects, plants, slimes, deep, drakes, demons, frost, sky,
  lycans, ghouls, rogues, merfolk, wisps, cutpurses, magi, citydead, soldiery, lords, ...wakeFamilies, ...portentFamilies, ...sentries,...companies]) {
  FAMILIES[f.id] = f;
  for (const [k, v] of Object.entries(f.kinds || {})) { if (KINDS[k]) throw new Error('foe kind ' + k + ' is in two families'); KINDS[k] = { ...v, family: f.id }; }
}
// the kinds that may walk an area's rooms, for the castle builder
export const kindsFor = (area) => Object.keys(KINDS).filter((k) => (KINDS[k].areas || []).includes(area) && KINDS[k].spawn !== 'place');

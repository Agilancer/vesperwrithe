// Five steps from dried edge to wet glint. Shared by the particle renderer
// and the offline painters for fragments, wounds, splashes and pools.
import { KINDS } from './foes/index.js';
export const fluids = {
  blood: ['#2a0410', '#5e0818', '#981020', '#d42a2a', '#ff7a6a'],
  oath: ['#14304a', '#1e5e86', '#36a0c8', '#82dcf0', '#e0fcff'],
  soul: ['#0a1e2e', '#12485a', '#228480', '#56c8ac', '#b6f8e0'],
  sap: ['#081a18', '#164a36', '#3a8e44', '#68b252', '#a8d672'],
  bile: ['#141e0c', '#465816', '#94a426', '#c2cc3a', '#ecf27e'],
  ichor: ['#4a2208', '#8a4a10', '#c8841c', '#f0c040', '#fff0a0'],
  molten: ['#7a1608', '#c83a0c', '#f47a18', '#ffc23c', '#fff3a8'],
  frost: ['#0e1c3a', '#1c3e6a', '#6cb0d0', '#b4e4ee', '#f4ffff'],
  silver: ['#1a1e30', '#2e3650', '#7c8ca8', '#b2c0d4', '#ffffff'],
  oil: ['#060509', '#14121c', '#2c2c40', '#464a64', '#6e7890'],
  void: ['#24103f', '#3f1b6e', '#6a30a6', '#9a57d8', '#c995ff'],
};

// The Iron Garrison is hollow plate animated by an oath. The soldiers of
// Phobos wear similar armour but are flesh and blood.
const families = {
  knights: 'oath', ironguard: 'oath', sworn: 'oath', regents: 'oath', pestilence: 'bile', oathbound: 'oath', bones: 'soul', spectres: 'soul',
  wisps: 'soul', constructs: 'oil', mimics: 'void', insects: 'ichor', silk: 'ichor',
  carapace: 'ichor', plants: 'sap', slimes: 'sap', demons: 'void', hellbrood: 'void',
  frost: 'frost', merfolk: 'oath',
};
const exceptions = {};
for (const [fluid, kinds] of Object.entries({
  blood: 'tick chestmimic haemomancer plaguebeak spithead gazehead clotrose',
  oath: 'hollowplate stormspirit windwraith cloudjelly bubbler puddle brineclaw kelpieflame',
  soul: 'chatterskull janus wailmask gorgon crownhead lichpriest lich charnelknight skullknight ossuarch pallchoir pallsteed dirgeorgan',
  frost: 'rimeback rimehowl glacierabbot rimescholar rimemagus shiverbun saltbison',
  ichor: 'bellhead putto rollingbust cherub footman doll marionette ballerina dressform puppethand jackbox brassgolem bellauto clockowl sluicecrab bellhermit hivesexton tollhusk waxvicar tithepurse pearlwidow molarfly mothnun keystrider',
  oil: 'ironwidow tar gargoyle grotesque pitgargoyle sawhelix rackwalker',
  silver: 'quicksilver mirror',
  molten: 'emberskull furnace slag slagmane salamander firenewt cinderdrake embertortoise firefiend hellhound lanternbat ashrisen burnt wickeft scaldpot emberkite kilnbadger',
  void: 'inkblot inkray inkshade adderquill squidcrown gibbetmoon mourninglace',
  sap: 'kingbolete briarhart jackofclubs',
  bile: 'acidjelly mold eyeooze biledemon plaguedead glasslung',
})) for (const kind of kinds.split(' ')) exceptions[kind] = fluid;

const bosses = {
  road: 'blood', hall: 'soul', cloister: 'silver', chapel: 'soul', stacks: 'void', lab: 'bile',
  aqueduct: 'oath', ossuary: 'soul', armoury: 'oath', conservatory: 'sap', mirrors: 'silver',
  foundry: 'molten', clock: 'oil', observatory: 'void', spire: 'void', barbican: 'oil',
  cinder: 'molten', wharf: 'ichor', boneyards: 'soul', magesrise: 'void', dukesrow: 'ichor',
};
const vespers = {
  road: 'sap', hall: 'ichor', alpha: 'frost', rookeries: 'blood', chainmarket: 'ichor',
  wharf: 'oath', boneyards: 'soul', magesrise: 'void', dukesrow: 'sap', approach: 'soul',
  cloister: 'ichor', chapel: 'void', stacks: 'oil', lab: 'silver', aqueduct: 'oath',
  ossuary: 'soul', armoury: 'oath', conservatory: 'sap', mirrors: 'silver', foundry: 'molten',
  clock: 'ichor', observatory: 'ichor', ramparts: 'frost', oubliette: 'soul', cinder: 'molten', spire: 'void',
};
export function fluidOf(e, alternate = false) {
  if (e.boss) return (alternate ? vespers : bosses)[e.area] || 'blood';
  if (e.decoy) return 'void';
  // a kind remade from scratch (src/foes/redo/) is a family of its own: it bleeds as its old family did, unless it names a fluid
  const k = KINDS[e.kind];
  return exceptions[e.kind] || (k && k.fluid) || families[e.fam] || (k && families[k.was]) || 'blood';
}

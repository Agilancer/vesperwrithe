// The Iron Guard (atlas foe_ironguard): seven of the Iron Garrison's fourteen, its heavy plate, its champion and its
// colours: the Great Knight, the Flail Knight, the Hollow Champion, the Headsman, the Banner Knight, the Bell Warden
// and the Hammer Knight. They are the garrison still (src/foes/knights.js: the same drill, family `ironguard`), but on
// 21 December 2026 the fourteen, redrawn taller, outgrew one sheet (2048 px a side at most: tools/bake_packs.mjs), so
// these seven and the missiles they throw are baked into an atlas of their own. The key prefix stays 'kn': the behaviour
// names its missiles by it (kn_s_quake_0 ...) and a missile is looked up in its shooter's own atlas, so a kind that
// moves between the two files must take its missiles with it. Each kind is painted on the plate rig in its own file
// (_<kind>.mjs); the garrison's missiles are all painted in knights.mjs, which keeps the other seven.
import { bakeFamily, contact, zoom, keepTones } from './_garrison.mjs';
import { Atlas } from '../px.mjs';
import { packArmour } from './_recast.mjs';
import { POLE, quake, toll, wave, rubble } from './knights.mjs';   // (first: the garrison's seven load before these, whichever file is baked)
import { kind as greatknight, rig as greatknightR } from './_greatknight.mjs';
import { kind as flailknight, rig as flailknightR } from './_flailknight.mjs';
import { kind as hollowchamp, rig as hollowchampR } from './_hollowchamp.mjs';
import { kind as executioner, rig as executionerR } from './_executioner.mjs';
import { kind as bannerknight, rig as bannerknightR } from './_bannerknight.mjs';
import { kind as bellwarden, rig as bellwardenR } from './_bellwarden.mjs';
import { kind as hammerknight, rig as hammerknightR } from './_hammerknight.mjs';

// ------------------------------------------------------------------------------------------------ the kinds
const KINDS = {};

// ---- Great Knight: black steel edged with gilt, an armet and a red plume, the great sword rested point down; painted
// on the plate rig (tools/art/foes/_greatknight.mjs)
KINDS.greatknight = greatknight();

// ---- Flail Knight: a barbute, black steel and wine, a spiked ball on its chain whirled overhead and lashed down onto the
// flags; painted on the plate rig (tools/art/foes/_flailknight.mjs)
KINDS.flailknight = flailknight();

// ---- the Hollow Champion: a duellist in black steel with an estoc, who comes apart and pulls himself together again;
// painted on the plate rig (tools/art/foes/_hollowchamp.mjs)
KINDS.hollowchamp = hollowchamp();

// ---- the Headsman: a hood of oxblood-black wool, a hide jerkin over black mail, the great bearded heading axe; painted on
// the plate rig (tools/art/foes/_executioner.mjs)
KINDS.executioner = executioner();

// ---- the Banner Knight: a herald's wine tabard, a circlet helm, the standard taller than he is; rallies the line and
// jabs with the spike; painted on the plate rig (tools/art/foes/_bannerknight.mjs)
KINDS.bannerknight = bannerknight();

// ---- Bell Warden: armour cast in bell-bronze, a bell for a helm, a small bell on a long haft that he brings down on the
// floor so the toll goes out along the ground; painted on the plate rig (tools/art/foes/_bellwarden.mjs)
KINDS.bellwarden = bellwarden();

// ---- Hammer Knight: the siege-breaker in black steel, a horned great helm, a war hammer as long as a man; painted on
// the plate rig (tools/art/foes/_hammerknight.mjs)
KINDS.hammerknight = hammerknight();

// ---- the air: every one of them jumps and lands on his own rig (tools/art/foes/_garrison.mjs airOf); the heavy plate
// barely leaves the floor, the champion tucks high. The Banner Knight jumps from the order as the garrison's other
// pole-arms do (POLE in knights.mjs: the pole upright in the fist, its butt by the front foot)
const AIR = {
  greatknight: [greatknightR, { tuck: 0.42, sq: 0.8 }], flailknight: [flailknightR, { tuck: 0.7 }], hollowchamp: [hollowchampR, { tuck: 1.15 }],
  executioner: [executionerR, { tuck: 0.42, sq: 0.8, w: [0, 26, 20, 0, 0] }], bannerknight: [bannerknightR, { ...POLE, arms: false }], bellwarden: [bellwardenR, { tuck: 0.42, sq: 0.8, w: [0, 20, 16, 0, 0] }],
  hammerknight: [hammerknightR, { tuck: 0.4, sq: 0.8, w: [0, 26, 20, 0, 0] }],
};
for (const [id, [rg, o]] of Object.entries(AIR)) KINDS[id] = rg.air(KINDS[id], o);

// ------------------------------------------------------------------------------------------------ baking
// the missiles these seven throw (src/foes/knights.js): `quake` the shock a Great Knight's, a Flail Knight's or a
// Hammer Knight's blow sends along the floor, `toll` the Bell Warden's dome of sound, `wave` the Great Knight's
// crescent, `rubble` what the Headsman's axe tears out of the flags. A new missile for one of them is painted in
// knights.mjs and listed here.
export function bake() {
  const r = bakeFamily('kn', KINDS, new Atlas(1920), { shots: { quake, toll, wave, rubble } });
  r.atlas.build = packArmour;   // packed as the garrison's own sheet is (tools/art/foes/_orders.mjs gives it that packer by its Axe Knight): a skyline under the tall banner and great sword frames, not shelves
  return keepTones(r);
}
if (process.argv[1] && process.argv[1].endsWith('ironguard.mjs')) {
  const { preview, atlas } = bake(), out = process.env.OUT || '/tmp/claude-0/s/590596291414/scratchpad/foes_garrison/', only = process.argv[2];
  if (process.argv[3] === 'z') zoom(preview, JSON.parse(process.argv[4]), `${out}zoom.png`, +(process.argv[5] || 5)); else contact(preview.filter((p) => !only || only === 'all' || p.kind === only || p.kind.startsWith('~')), `${out}sheet_ironguard${only ? '_' + only : ''}.png`, { scale: +(process.argv[3] || 3) });
  const b = atlas.build(); console.log('atlas', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
}

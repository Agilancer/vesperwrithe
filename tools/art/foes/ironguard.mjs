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
import { quake, toll, wave, rubble } from './knights.mjs';   // (first: the garrison's seven load before these, whichever file is baked)
import { kinds as PANOPLY } from './panoply/index.mjs';

// ------------------------------------------------------------------------------------------------ the kinds
// (tools/art/foes/panoply/ironguard.mjs, on the skeleton Lord Straker was remade with)
const KINDS = {}; for (const id of ['greatknight', 'flailknight', 'hollowchamp', 'executioner', 'bannerknight', 'bellwarden', 'hammerknight']) KINDS[id] = PANOPLY[id]();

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

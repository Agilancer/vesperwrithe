import { wolf } from './_grey_wolf.mjs';
// The Pack: the castle's and the wood's beasts. A larder rat and the rat king, the gaunt hound, the grey wolf, the tusk
// boar, the cave bear, the menagerie leopard, the twin-headed dog, the cage ape, the barrow mole, the chained mastiff and
// the quill hog. All stand on one skeleton (tools/art/foes/_beast_quad.mjs: spine, shoulder blade, elbow, wrist, the hind
// leg's Z, heads pixelled by hand); the kinds themselves are in _beast_dogs.mjs, _beast_big.mjs and _beast_small.mjs.
// Atlas foe_beasts; behaviour in src/foes/beasts.js.
import { C, Atlas, add, dv, ball, tube, bakeKinds, bakeShot, kindSheet, familySheet, zoom } from './_wild.mjs';
import { FOES_BEASTS as P, ENV } from '../palette.mjs';
import * as DOGS from './_beast_dogs.mjs';
import * as BIG from './_beast_big.mjs';
import * as SMALL from './_beast_small.mjs';

const QUILL = P.quill;
export const KINDS = { rat: SMALL.rat, ratking: SMALL.ratking, hound: DOGS.hound, wolf, boar: BIG.boar, bear: BIG.bear, cat: BIG.cat, twinhound: DOGS.twin, ape: SMALL.ape, mole: SMALL.mole, mastiff: DOGS.mastiff, quillhog: SMALL.quillhog };

// ------------------------------------------------------------------------------------------------ missiles
function bakeShots(atlas, meta, preview) {
  // a quill in flight, sixteen headings: pale shaft, dark band, needle point
  bakeShot(atlas, meta, preview, 'quill', 16, 22, (L, i, T) => { const d = dv(90 - i * 22.5), c = T([0, 0]), a = add(c, d, -6), b = add(c, d, 6); tube(L, [a, b], [1.6, 0.8], QUILL, { bias: 0.1, pat: (s, u) => (u > 4 && u < 7 ? -3 : 0) }); });
  // the ape's thrown stone, tumbling (four turns, each drawn afresh)
  bakeShot(atlas, meta, preview, 'rock', 4, 16, (L, i, T) => { const c = T([0, 0]); ball(L, c, 3.4, 2.8, ENV.stone.slice(2), { bias: 0.05, pat: (x, y, u, v) => ((u * Math.cos(i * 0.8) + v * Math.sin(i * 0.8)) > 0.4 ? -1 : 0) }); L.px(Math.round(c[0]) + [1, 0, -1, 0][i], Math.round(c[1]) + [0, 1, 0, -1][i] - 1, ENV.stone[7]); });
  // a clod of earth the mole throws up as it breaks surface
  bakeShot(atlas, meta, preview, 'clod', 3, 12, (L, i, T) => { const c = T([0, 0]); ball(L, c, 2, 1.6 + (i & 1) * 0.4, ENV.earth, { bias: 0.3 }); });
}

// ------------------------------------------------------------------------------------------------ bake
export function bake() {
  const { atlas, meta, preview } = bakeKinds(KINDS, 'q_');
  bakeShots(atlas, meta, preview);
  bake.preview = preview;
  return { atlas, meta };
}

if (process.argv[1] && process.argv[1].endsWith('beasts.mjs')) {
  const out = process.env.OUT || '/tmp/foes_beasts/', only = process.argv[2];
  const { atlas, meta } = bake(), b = atlas.build(); console.log('atlas', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
  for (const id of [...Object.keys(KINDS), 'shots']) if (!only || only === id) kindSheet(bake.preview, id, id, `${out}beasts_${id}.png`, +(process.env.SCALE || 3));
  if (process.argv[3]) zoom(bake.preview, only, process.argv[3].split(',').map((s) => s.split(':')).map(([a, i]) => [a, +i]), `${out}zoom.png`, 6);
  if (!only) familySheet(bake.preview, Object.keys(KINDS), `${out}beasts_family.png`, 3);
  for (const [k, A] of Object.entries(meta.kinds)) for (const [n, m] of Object.entries(A)) if (m.speed) console.log(k, n, 'speed', m.speed);
}

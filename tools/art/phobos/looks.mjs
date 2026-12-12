// What each district of Phobos is built of (the owner's PHOBOS-TOWN and PHOBOS-TEXTURES, turned side-on): its walls,
// timbers, roofs, glass, the cloth hung out of it, and the night over it. Master ramps only (tools/art/palette.mjs).
import { ENV as E, ARMS as A, ZOMBIE as Z } from '../palette.mjs';

// wall: ramp, base tone, kind (ashlar / plaster / brick / board / charred / pale); trim: quoins, plinth and sills;
// timber: the frame (null: none) and its pattern; roofs: the shapes the district builds, roof: the ramp they are
// covered with; glass: lit panes (warm or cold); cloth: what hangs from it; extra: the district's own dressing
export const LOOK = {
  barbican: { wall: [E.stone, 3, 'ashlar'], plinth: [A.obsidian, 2], trim: [E.stone, 5], timber: null, roofs: ['hip', 'flat', 'hip', 'parapet'], roof: [E.deep, 2], glass: E.flame, arch: true, bars: true,
    cloth: [E.carpet], chimney: [E.stone, 2], extra: ['quoins', 'banner', 'slits'], ground: 'flags', sky: [E.deep, 1] },
  cinder: { wall: [A.ash, 1, 'charred'], plinth: [A.obsidian, 1], trim: [A.ash, 2], timber: [A.ebony, 1, 'posts'], roofs: ['ruin', 'ruin', 'gable', 'ruin'], roof: [A.ebony, 1], glass: A.ember, arch: false,
    cloth: [A.ash], chimney: [A.ash, 1], extra: ['soot', 'stacks', 'rafters'], ground: 'ash', sky: [A.ember, 0] },
  rookeries: { wall: [A.horn, 1, 'plaster'], plinth: [E.stone, 2], trim: [E.wood, 2], timber: [A.ebony, 1, 'close'], roofs: ['gable', 'gambrel', 'pent', 'gable'], roof: [E.bark, 2], glass: E.flame, arch: false, jetty: 6,
    cloth: [A.linen, A.plum, A.ochre, A.teal, E.carpet], chimney: [E.earth, 1], extra: ['washing', 'gallery'], ground: 'boards', sky: [E.bark, 0] },
  chainmarket: { wall: [A.linen, 1, 'plaster'], plinth: [E.stone, 3], trim: [E.stone, 4], timber: [E.wood, 1, 'vee'], roofs: ['crow', 'crow', 'gable', 'crow'], roof: [A.copper, 1], glass: E.flame, arch: false, jetty: 5,
    cloth: [E.carpet, A.ochre, E.sky], chimney: [E.earth, 2], extra: ['hoist', 'oriel', 'chains'], ground: 'cobbles', sky: [A.copper, 0] },
  wharf: { wall: [E.wood, 2, 'board'], plinth: [E.stone, 2], trim: [E.wood, 3], timber: [E.wood, 1, 'posts'], roofs: ['gambrel', 'gambrel', 'gable', 'hip'], roof: [A.jade, 1], glass: E.flame, arch: false,
    cloth: [A.linen, E.cloud], chimney: [E.stone, 2], extra: ['hoist', 'gallery', 'moss'], ground: 'quay', sky: [E.water, 0] },
  tanners: { wall: [A.ochre, 1, 'plaster'], plinth: [E.earth, 2], trim: [E.earth, 3], timber: [A.ebony, 1, 'posts'], roofs: ['gable', 'pent', 'gambrel', 'loft'], roof: [E.leaf, 1], glass: E.flame, arch: false, jetty: 4,
    cloth: [A.horn, E.earth, A.jade], chimney: [E.earth, 1], extra: ['hides', 'louvres'], ground: 'steps', sky: [E.leaf, 0] },
  boneyards: { wall: [A.ivory, 1, 'pale'], plinth: [E.stone, 2], trim: [Z.bone, 2], timber: null, roofs: ['hip', 'gable', 'flat', 'hip'], roof: [A.ash, 2], glass: E.glassG, arch: true,
    cloth: [Z.shroud], chimney: [E.stone, 2], extra: ['bones', 'niches'], ground: 'earth', sky: [E.mist, 0] },
  barracks: { wall: [E.stone, 2, 'ashlar'], plinth: [A.obsidian, 2], trim: [E.stone, 4], timber: null, roofs: ['merlons', 'hip', 'merlons', 'parapet'], roof: [E.hall, 2], roof2: [A.crimson, 1], glass: E.flame, arch: true, bars: true,
    cloth: [E.carpet], chimney: [E.stone, 2], extra: ['slits', 'banner', 'lantern'], ground: 'flags', sky: [E.carpet, 0] },
  magesrise: { wall: [E.marble, 2, 'ashlar'], plinth: [E.stone, 2], trim: [E.marble, 4], timber: null, roofs: ['mansard', 'crow', 'hip', 'spire'], roof: [E.verdigris, 0], glass: E.ice, arch: true,
    cloth: [E.glassV], chimney: [E.marble, 2], extra: ['finials', 'oriel', 'runes'], ground: 'flags', sky: [E.ice, 0] },
  dukesrow: { wall: [E.stone, 4, 'ashlar'], plinth: [E.stone, 2], trim: [E.marble, 4], timber: null, roofs: ['mansard', 'hip', 'crow', 'mansard'], roof: [A.silver, 1], glass: E.flame, arch: true,
    cloth: [E.grass], chimney: [E.stone, 3], extra: ['quoins', 'urns', 'oriel', 'gilt'], ground: 'flags', sky: [E.gold, 0] },
  approach: { wall: [E.stone, 3, 'ashlar'], plinth: [A.obsidian, 2], trim: [E.stone, 5], timber: null, roofs: ['crow', 'hip', 'mansard', 'merlons'], roof: [A.crimson, 1], glass: E.flame, arch: true, bars: true,
    cloth: [E.carpet], chimney: [E.stone, 2], extra: ['slits', 'quoins', 'banner'], ground: 'flags', sky: [A.crimson, 0] },
};
export const DISTRICT_IDS = Object.keys(LOOK);

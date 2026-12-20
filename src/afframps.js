// The colours of the afflictions (src/afflict.js), five steps dark to light, each taken whole from a master ramp
// (assets/art.json palette: ENV.flame, GARRISON.frost / storm / holy / hex, ENV.glassV, ENV.blood, ENV.moon and mist,
// ARMS.ochre / obsidian, ENV.stone, GARRISON.starfire, ENV.glassG). The painter of the arms (tools/art/arms_parts.mjs)
// edges and inlays an afflicted weapon in them; the game draws every glow, mote, smear and burst of an affliction in them.
export const AFF_RAMP = {
  burn: ['#7a1608', '#c83a0c', '#f47a18', '#ffc23c', '#fff3a8'],
  frost: ['#1c3e6a', '#3474a0', '#6cb0d0', '#b4e4ee', '#f4ffff'],
  shock: ['#1a1a4a', '#2c3a8a', '#4c7ad0', '#94c4f4', '#e8f8ff'],
  radiance: ['#4a2e0e', '#8a6420', '#c8a038', '#f0d87a', '#fffadc'],
  curse: ['#350a42', '#581466', '#82248a', '#ae46a8', '#da86c8'],
  bleed: ['#2a0410', '#5e0818', '#981020', '#d42a2a', '#ff7a6a'],
  gust: ['#44588a', '#8f93a8', '#c9cbc4', '#ecebd2', '#fffbe6'],
  quake: ['#2a160e', '#5a3414', '#8e5a1c', '#c08a2c', '#e8be5a'],
  poison: ['#0a200e', '#16421a', '#2a7026', '#52a43a', '#94d65a'],
  acid: ['#16421a', '#52a43a', '#94d65a', '#d8fca0', '#fff0a0'],
  stone: ['#24223f', '#4c4f76', '#6a7095', '#8f98b5', '#b9c4d6'],
  void: ['#08060e', '#2a1f48', '#463a76', '#7c6cb4', '#b4b4f8'],
};
// the hero's own smear ramp (HERO.smear) and the plain steel spark, for arms with no affliction
export const PLAIN_RAMP = ['#262c44', '#5b63c8', '#8fb4ee', '#cfeeff', '#ffffff'];
// the gem an affliction sets in a hilt when the weapon names none
export const AFF_GEM = { burn: 'ruby', frost: 'sapphire', shock: 'sapphire', radiance: 'pearl', curse: 'amethyst', bleed: 'ruby', gust: 'emerald', quake: 'amber', poison: 'emerald', acid: 'amber', stone: 'pearl', void: 'jet' };

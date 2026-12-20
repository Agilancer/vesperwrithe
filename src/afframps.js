// The colours of the afflictions (src/afflict.js), five steps dark to light, each taken whole from a master ramp
// (assets/art.json palette: ENV.flame, GARRISON.frost / storm / holy, ENV.glassV, ENV.blood, ENV.moon and mist, ZOMBIE.rust,
// ARMS.jade (poison, a cold venom), GARRISON.hex (acid, a bright bile), ENV.limeH (stone, a warm granite), ARMS.obsidian with
// GARRISON.starfire (void). No two share a step, so no two afflictions read alike. The painter of the arms (tools/art/arms_parts.mjs)
// edges and inlays an afflicted weapon in them; the game draws every glow, mote, smear and burst of an affliction in them.
export const AFF_RAMP = {
  burn: ['#7a1608', '#c83a0c', '#f47a18', '#ffc23c', '#fff3a8'],
  frost: ['#1c3e6a', '#3474a0', '#6cb0d0', '#b4e4ee', '#f4ffff'],
  shock: ['#1a1a4a', '#2c3a8a', '#4c7ad0', '#94c4f4', '#e8f8ff'],
  radiance: ['#4a2e0e', '#8a6420', '#c8a038', '#f0d87a', '#fffadc'],
  curse: ['#350a42', '#581466', '#82248a', '#ae46a8', '#da86c8'],
  bleed: ['#2a0410', '#5e0818', '#981020', '#d42a2a', '#ff7a6a'],
  gust: ['#44588a', '#8f93a8', '#c9cbc4', '#ecebd2', '#fffbe6'],
  quake: ['#2e1612', '#5a2c18', '#8a4a22', '#b86c2c', '#dc9a48'],
  poison: ['#0a1c20', '#123c36', '#22644e', '#46946a', '#8ac69a'],
  acid: ['#16421a', '#2a7026', '#52a43a', '#94d65a', '#d8fca0'],
  stone: ['#443a43', '#736666', '#a4968a', '#d1c5b0', '#f3e9d5'],
  void: ['#08060e', '#2a1f48', '#463a76', '#7c6cb4', '#b4b4f8'],
};
// the hero's own smear ramp (HERO.smear) and the plain steel spark, for arms with no affliction
export const PLAIN_RAMP = ['#262c44', '#5b63c8', '#8fb4ee', '#cfeeff', '#ffffff'];
// the gem an affliction sets in a hilt when the weapon names none
export const AFF_GEM = { burn: 'ruby', frost: 'sapphire', shock: 'sapphire', radiance: 'pearl', curse: 'amethyst', bleed: 'ruby', gust: 'emerald', quake: 'amber', poison: 'emerald', acid: 'amber', stone: 'pearl', void: 'jet' };

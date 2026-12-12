// Master palette. Every ramp runs dark -> light and shifts hue as it climbs: shadows lean to plum and
// night blue, lights lean warm (torch, skin) or to the cold teal of the moon.
import { ramp, C } from './px.mjs';

export const INK = C('#140d1f');

export const HERO = {
  skin: ramp('#6e3440', '#a85c4e', '#d88f6a', '#f4c097', '#ffe3c6'),
  hair: ramp('#1f0f15', '#361a1a', '#4f2a1f', '#6b3f28', '#8c5a36'),   // dark brown: plum in the shadow, a warm chestnut crest
  buzz: ramp('#3e2724', '#56392f', '#704d3d'),              // the undercut: the same brown, shaved down to a shadow
  stubble: ramp('#54404a', '#6b5058', '#8a6866'),           // cool grey-brown along the jaw, chin and upper lip
  coat: ramp('#0e1f2c', '#143543', '#1c4e58', '#2a7076', '#48a096', '#90d4be'), // dark petrol, a step above the night sky: shadow, body, the lit front plane, its rim; the last two only as glints
  lining: ramp('#2a0f24', '#4a1836', '#742746'),
  scarf: ramp('#24103f', '#3f1b6e', '#6a30a6', '#9a57d8', '#c995ff'),
  shirt: ramp('#5e6a92', '#98a4c6', '#d3daee', '#fbfcff'),
  trouser: ramp('#110f1c', '#1d1b2f', '#2e2b47', '#454266'),
  leather: ramp('#14080e', '#26101a', '#3e1620', '#5c2226', '#844030'),
  glove: ramp('#2a1620', '#4a2a30', '#74473f', '#a06a52'),
  steel: ramp('#262c44', '#4a587a', '#8394b4', '#c3d1e4', '#f4fbff'),
  gold: ramp('#5a3510', '#9a6417', '#d69d2e', '#f7d564', '#fff7c2'),
  iron: ramp('#0c0e18', '#1c2030', '#343c54', '#5d6c88', '#93a3b8'), // black iron: mace head, great-sword hilt
  rust: ramp('#4a2416', '#8a4a22', '#b86a30'),
  verdigris: ramp('#1c4a48', '#3c8d8a', '#7fc4b4'),
  smear: ramp('#5b63c8', '#8fb4ee', '#cfeeff', '#ffffff'),   // the light a blade leaves behind
};

export const ZOMBIE = {
  // Gravewalker: sickly grave-green flesh (kept under the hero's lights), burial rags stained dark with earth
  flesh: ramp('#16222a', '#2a4240', '#466656', '#6c8a68', '#93a67e'),
  rag: ramp('#1c1218', '#34221e', '#523626', '#6e4c2e', '#88663a'),
  // Mourner: ash-violet winding sheet, grey-lilac skin, hair like wet soot
  fleshB: ramp('#2a2036', '#4c3e58', '#7a6c84', '#a89cac', '#d8d0d4'),
  shroud: ramp('#2c2142', '#4c3a6a', '#786496', '#a894bc', '#d6cae4'),
  hair: ramp('#110b19', '#231a2e', '#3b2e4a'),
  // Gate Corpse: leather-dry skin, a buff gambeson, the wine tabard of the gate, an iron kettle helm going to rust
  fleshC: ramp('#24161e', '#47312e', '#705242', '#9a7c5e', '#c2a882'),
  gambeson: ramp('#33283c', '#5f4f54', '#917f6e', '#c0af8e', '#e8dcb6'),
  rust: ramp('#2e1612', '#5a2c18', '#8a4a22', '#b86c2c', '#dc9a48'),
  helm: ramp('#161a2a', '#2a3248', '#465470', '#6c7c98', '#9aaac0', '#d0dcea'), // cold iron, one glint at the top
  tabard: ramp('#2c0c22', '#5a1632', '#88263a', '#ae4a46'),
  hose: ramp('#221a30', '#3a3050', '#584c72', '#7a6e96'),
  boot: ramp('#1c0e14', '#34181c', '#522622', '#74402c', '#96603c'),
  // shared
  ragB: ramp('#1f1a12', '#3a301f', '#5a4b30', '#7d6c48'),
  rot: ramp('#2a0d14', '#541722', '#8a2a2a'),
  gut: ramp('#4a1020', '#8a2a36', '#c05a5a', '#e89a88'),
  bone: ramp('#4a4258', '#857c8c', '#c2bab4', '#efe8d6'),
  dirt: ramp('#140e14', '#2a1a1c', '#44291f', '#634027', '#84603a'),
  eye: C('#ffd95e'), eyeGlow: C('#ff7a2a'),
};

// Blood and impact colours (effects, gibs, pools). The game's particle code uses the same hexes.
export const GORE = {
  blood: ramp('#2a0410', '#5e0818', '#981020', '#d42a2a', '#ff7a6a'),
  flash: ramp('#5b63c8', '#8fb4ee', '#cfeeff', '#ffffff'),
};

export const ENV = {
  // cold night stone (exterior walls, ruins)
  stone: ramp('#0d0b18', '#17152a', '#24223f', '#353558', '#4c4f76', '#6a7095', '#8f98b5', '#b9c4d6'),
  // hall stone warmed by candlelight
  hall: ramp('#120a16', '#201224', '#321c30', '#4a2a3c', '#683f48', '#8a5a55', '#b07e66', '#d6aa80'),
  // far interior, cooled and dimmed for depth
  deep: ramp('#0a0814', '#110e20', '#1a1730', '#252342', '#333358', '#45486e'),
  earth: ramp('#0c0911', '#171019', '#241720', '#35212a', '#4a2f31', '#63433a'),
  grass: ramp('#06121a', '#0b2224', '#12372f', '#1f523a', '#37733f', '#62984a'),
  leaf: ramp('#050c14', '#08181d', '#0e2826', '#173a30'),
  bark: ramp('#0a0810', '#15101a', '#231a24', '#362831', '#4d3b40'),
  wood: ramp('#170d10', '#2b1814', '#45271a', '#653c22', '#8a5a30', '#b3824a'),
  iron: ramp('#090a14', '#141828', '#232a40', '#3a4560', '#5d6c88', '#93a3b8'),
  carpet: ramp('#2a0613', '#4d0a1c', '#7a1124', '#a81d2b', '#d2433a', '#ee7a55'),
  gold: ramp('#3b2010', '#6e4312', '#a8721c', '#d9a633', '#f7d868', '#fff6c4'),
  sky: ramp('#04030c', '#080818', '#0d0e28', '#14173a', '#1c224e', '#283264', '#38467c', '#4f6094'),
  cloud: ramp('#0d0e28', '#171a3e', '#232a55', '#36416f', '#56628c', '#8a93ae'),
  moon: ramp('#8f93a8', '#c9cbc4', '#ecebd2', '#fffbe6'),
  glass: ramp('#0c1030', '#16215a', '#24408c', '#3d6cc0', '#74a8e8', '#c2e2ff'),
  glassR: ramp('#2a0618', '#5e0c26', '#9c1830', '#d8413a', '#f6905a'),
  glassG: ramp('#3a2408', '#7a5210', '#c08a1c', '#f0c440', '#fff0a0'),
  flame: ramp('#7a1608', '#c83a0c', '#f47a18', '#ffc23c', '#fff3a8', '#ffffff'),
  mist: ramp('#1a2040', '#2a3560', '#44588a'),
  water: ramp('#060a1c', '#0c1632', '#152850', '#234474'),
  blood: ramp('#2a0410', '#5e0818', '#981020', '#d42a2a'),
  // old bell bronze (the castle's device) and the green that creeps over it
  bronze: ramp('#150b12', '#2b1919', '#48291c', '#6b4421', '#8f662a', '#b58d3e', '#dcbf6c'),
  verdigris: ramp('#122e2d', '#1e4944', '#346e5f'),
  // hall stone where blue glass light falls on it (index-parallel to `hall`)
  pool: ramp('#0f0c20', '#1a1736', '#28254e', '#3a386c', '#53528c', '#7375aa', '#999cc6', '#c3c8e2'),
  // the red runner under the same light (index-parallel to `carpet`)
  carpetPool: ramp('#220a26', '#3e1240', '#5e1f5a', '#823576', '#a65a92', '#c88fb6'),
  wax: ramp('#8a7c68', '#c4b594', '#efe4c4'),
  // cool pale marble (the cloister, the gallery): night-blue in the joints, a warm white where the light lies
  marble: ramp('#16152a', '#25253e', '#393a56', '#525670', '#6f758c', '#9198aa', '#b8bec8', '#dfe1dc'),
  // ice and hoar frost: deep sea-blue cores, moon-teal faces
  ice: ramp('#0a1430', '#122a52', '#1c4874', '#2e6c94', '#5296b4', '#8cc4d2', '#cceeee'),
  // the Dark Lord's glass: a magenta violet, kept apart from the hero's blue-violet scarf
  glassV: ramp('#1a0624', '#350a42', '#581466', '#82248a', '#ae46a8', '#da86c8'),
};

// The dead and the haunted (src/foes/{bones,spectres,heads,gaol,mimics}.js): bone, grave light, the gaol's flesh,
// hemp and hoods, the household things that wake. Shadows run to plum and night blue; lights to ivory, ember or moon teal.
export const FOES_DEAD = {
  bone: ramp('#2a1b2c', '#584456', '#8f7c7c', '#c5b59a', '#ebe1c2', '#fffaea'),      // clean bone: plum hollows, ivory crowns
  boneOld: ramp('#21131b', '#47292b', '#764f36', '#a5804c', '#cfb376', '#eedcaa'),   // ossuary bone, stained with the earth
  boneAsh: ramp('#141428', '#30304a', '#585c7c', '#8e94ac', '#c8cedb', '#f0f4f4'),   // bone burned grey (the keep, the spire)
  marrow: ramp('#12060e', '#2c0e1a', '#4c1824', '#6e2630'),                           // the dark inside: sockets, rib gaps, throats
  soul: ramp('#0a1e2e', '#12485a', '#228480', '#56c8ac', '#b6f8e0', '#f2fff8'),      // grave light: teal fire in empty sockets
  ghost: ramp('#121430', '#222c56', '#3a5482', '#628aaa', '#9fc4d0', '#e0f4ee'),     // a shade: night blue to moon white
  ghostV: ramp('#170c2a', '#311e4c', '#573a78', '#896ea8', '#c2b0d6', '#eee6f4'),    // a keening one: grief violet
  ecto: ramp('#091c1a', '#113a32', '#1f644c', '#3e9866', '#80cc86', '#ccf2ac'),      // grave-slime green
  hood: ramp('#0d060d', '#200f17', '#38151f', '#561f29', '#7a3033', '#a04a40'),      // the headsman's hood, oxblood black
  sack: ramp('#19110f', '#31241b', '#513d2b', '#755d3e', '#9c8156', '#c2a674'),      // sackcloth, prison rags
  skin: ramp('#23131d', '#4b2c2f', '#795043', '#a5785c', '#cfa380', '#efcda6'),      // gaol flesh: grimed and wan
  skinR: ramp('#250f19', '#501e23', '#82382d', '#b25e3c', '#d88a5b', '#f3ba88'),     // the brute and the headsman: ruddy
  hemp: ramp('#1f150d', '#3c2a19', '#604628', '#88683c', '#b29058', '#d6b87c'),      // rope, straw, wicker
  parch: ramp('#291b23', '#554037', '#8c7454', '#c2a878', '#eadaac', '#fff5da'),     // paper and vellum
  ebony: ramp('#09050f', '#160c17', '#271725', '#3c2734', '#583c46', '#7a5858'),     // black lacquered wood
  bookG: ramp('#07151a', '#0d2b2b', '#19493b', '#2b6b4b', '#4b9357'),
  bookB: ramp('#0b0d25', '#151d47', '#23336b', '#374d8d', '#5771ab'),
  snake: ramp('#07130e', '#11311f', '#1f572f', '#398137', '#6fad45', '#bbd777'),     // the gorgon's tresses
  stoneG: ramp('#141920', '#293533', '#49594f', '#71836f', '#a1af93', '#ced5b7'),    // a face gone half to stone
  porcelain: ramp('#251f35', '#534b65', '#8d859b', '#c7bfcb', '#ede7e4', '#fdfaf2'), // masks, a bust's lacquer
  rosy: ramp('#2f1329', '#692b3f', '#a75359', '#db897b', '#f7c3a7', '#fff0dc'),      // the cherub's cheeks
  bile: ramp('#151709', '#2d330f', '#515f17', '#859925', '#c3cf3f', '#eef2a0'),      // what the bloated head spits
  gaze: ramp('#290517', '#690b23', '#b71b2f', '#ef593b', '#ffaf6f', '#ffe8c0'),      // the watching eye
  gown: ramp('#1c0f24', '#3e1d3d', '#6b3156', '#9c4f6e', '#cc8296', '#f0c4cc'),      // a ball-gown gone cold: dusk rose
};

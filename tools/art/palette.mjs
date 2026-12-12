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

// The second set of bosses (the stacks, the laboratory, the aqueduct, the ossuary, the armoury). Each ramp runs dark to
// light and leans plum / night blue in its shadows and warm or moon-teal in its lights, as the rest.
export const BOSSES_2 = {
  // The Last Archivist: robes of old vellum gone grey with ink, the ink itself, and the lamp-glass of his spectacles
  vellum: ramp('#1f1628', '#3a2c3c', '#5e4c56', '#8a7a74', '#b6a68e', '#dcd0ae', '#f4ecd0'),
  ink: ramp('#06061a', '#0d1030', '#182252', '#26387a', '#3d58a6'),
  ashen: ramp('#2a1e2c', '#4e3c48', '#7c6a6c', '#a8988e', '#d2c6b0'),
  lens: ramp('#5a2a10', '#a85a14', '#e8a028', '#ffe070', '#fffbd0'),
  // The Homunculus Choir: the alchemical liquor (a bottle green going to acid light), the little bodies, the glass
  liquor: ramp('#081a18', '#0e3026', '#17482e', '#2a6a34', '#4c923c', '#8cbc4c', '#d0e888'),
  homun: ramp('#2e1424', '#572a3a', '#8a4a52', '#bc7a72', '#e2ae98', '#f8dcc4'),
  vessel: ramp('#0a1426', '#132a44', '#1e4a62', '#3a7a86', '#76b2b0', '#c8ecdc'),
  // The Sluice Leviathan: its hide, its pale belly, the glow of its blind eyes
  hide: ramp('#05090f', '#0b1820', '#132b34', '#1d434a', '#2c6260', '#4a8a7a', '#86bca0'),
  belly: ramp('#231c2a', '#463a48', '#706270', '#9c8e90', '#c8bcae', '#ece2cc'),
  blind: ramp('#0e3a44', '#1a6a6e', '#3aa8a0', '#8ae4cc', '#e2fff0'),
  // The Bone Colossus: old bone from the dark of the pit to the candle's edge, and the cold fire in its sockets
  ossein: ramp('#120e1a', '#2a2232', '#4a3e4a', '#726458', '#9c8c74', '#c6b896', '#e8dcbc', '#fff8e2'),
  wisp: ramp('#10283c', '#1c4c66', '#2e8296', '#62c0c4', '#b2f0e4'),
  // The Twin Castellans: blued plate, the Elder's oxblood surcoat, the Younger's night-blue one, and the ash inside
  plate: ramp('#0b0c18', '#171b2e', '#262f48', '#3c4a66', '#5c6e8c', '#8a9cb6', '#c4d2e2', '#f2f8ff'),
  oxblood: ramp('#1c0610', '#3a0c1c', '#5e1426', '#86222e', '#ac3c38'),
  nightcoat: ramp('#080a1e', '#10183a', '#1a2a5a', '#2a427c', '#40609e'),
  ash: ramp('#141018', '#2a242c', '#48404a', '#6e6668', '#9a9290'),
};

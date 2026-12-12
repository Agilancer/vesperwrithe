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

// The City State of Phobos: the liveries of Velscour's own (blood red, royal blue, white with skulls, forest green, grey
// with gold: the owner's five; royal blue and grey-with-gold are never put on one figure or in one district), the
// thieves' leathers and rags, the mages' robes and their fires, and the city's dead. Every ramp dark -> light, shadows
// to plum and night blue, lights warm (or to the moon's teal for the cold ones).
export const PHOBOS = {
  blood: ramp('#22040f', '#480a1c', '#76122a', '#a41f30', '#cc3c3c', '#ec7058'),          // his blood red: tabards, cloaks, plumes
  royal: ramp('#0c0a26', '#141a52', '#1e2e88', '#2c4cb6', '#4e78d8', '#94b8f2'),           // royal blue (the Rise's guard)
  bone: ramp('#2e2838', '#5a5262', '#8e8692', '#bdb6b4', '#e2dccc', '#fcf8ea'),             // white with skulls
  forest: ramp('#081216', '#0e241c', '#183e24', '#285a2c', '#3e7a38', '#6ca452'),           // forest green (the Wharf's and the Steps')
  grey: ramp('#121219', '#24242f', '#3c3c4a', '#5a5a68', '#80808c', '#b0b0b6'),             // the grey of grey-with-gold (gold from ENV.gold)
  plate: ramp('#0e0f1c', '#1c2034', '#323a54', '#525e7c', '#7e8ca8', '#b4c2d4', '#eaf2fa'), // the knights' plate: blue-black shadow, one cold glint
  black: ramp('#060509', '#100d17', '#1c1726', '#2c2438', '#443850', '#64587a'),            // the black knight's blacked iron
  leather: ramp('#140a0c', '#26141a', '#3c2020', '#583026', '#7a4630', '#9e6440'),          // jerkins, belts, scabbards
  rag: ramp('#100c12', '#1e1820', '#2e2630', '#423842', '#5a4e56', '#76686c'),              // the thieves' greys and soot
  ochre: ramp('#2a1408', '#52280c', '#7e4414', '#a8661e', '#cc8e34', '#ecbe62'),            // the Chain Duke's men: an ochre sash
  hose: ramp('#14101c', '#221c2e', '#342a44', '#4a3e5c', '#645676'),                         // breeches and hose under the liveries
  violet: ramp('#12061c', '#240c34', '#3c1450', '#58206c', '#7a348a', '#a058aa'),           // the evil mages' robes
  ember: ramp('#1a0606', '#3a0c0a', '#62160e', '#8e2a12', '#bc4a18', '#e47a2c'),            // the pyromancers' robes
  frost: ramp('#0a1024', '#142246', '#1e3c6a', '#30608e', '#5290b0', '#94c6d6'),            // the rime magi
  storm: ramp('#0c0c1e', '#16183a', '#22285a', '#343e7a', '#505e9c', '#7c8cc0'),            // the storm magi: slate indigo
  grave: ramp('#080c0e', '#101a1a', '#1a2a26', '#283c34', '#3c5444', '#587056'),            // the necromancers' black-green
  ash: ramp('#16141a', '#2a2630', '#423c46', '#5e5660', '#7e7680', '#a8a0a4'),              // the augurs' ash grey; the burnt
  necro: ramp('#0a2014', '#164a24', '#2a7a30', '#58b03c', '#9ade5a', '#e2ffa8'),            // grave-light: necromancy's green fire
  spark: ramp('#3a3c9a', '#6a7ee0', '#a8c4ff', '#e4f2ff', '#ffffff'),                       // lightning
  rune: ramp('#3a0e4a', '#7a2a8a', '#c25ac4', '#f0a6ee', '#fff0fc'),                        // wards and blinks
  char: ramp('#07050a', '#130d12', '#22161a', '#36221e', '#4e3224', '#6c4630'),             // burnt flesh and charcoal
  plague: ramp('#1a1a10', '#30301a', '#4c4a24', '#6c6630', '#908642', '#b8aa5c'),           // plague flesh, yellowed
  boil: ramp('#3a1a14', '#6e3020', '#a04e2c', '#d0844a'),                                    // its boils
  drowned: ramp('#0e1422', '#1a2638', '#2a3e50', '#405a68', '#5e7a84', '#88a2a4'),          // the drowned: blue-grey, bloated
  rope: ramp('#1e140e', '#3a2818', '#5c4426', '#806238', '#a8884e'),                         // noose and banner cord
  smear: ramp('#6a3a5a', '#b67890', '#eac2c6', '#fff6f0'),                                   // the light a foe's blade leaves (warm, not the hero's blue)
};

// ---- arms and armour: the metals, woods, horn and stones the castle's 800 weapons and its harness are made of.
// Each runs dark -> light with the same hue drift as the master ramps: shadows to plum or night blue, lights warm or moon-teal.
export const ARMS = {
  silver: ramp('#2c2a44', '#55587a', '#8e94b0', '#c8d0de', '#f6faff'),          // polished, cooler and brighter than road steel
  copper: ramp('#2e1018', '#5c2220', '#8e3e26', '#c26a3a', '#eea468'),
  ember: ramp('#2e0812', '#6e140e', '#b23412', '#ec7022', '#ffc45a'),            // steel kept red-hot: an ember-forged edge
  crimson: ramp('#22061a', '#4c0c24', '#801830', '#b8383c', '#ea7a66'),          // blood-dark steel
  obsidian: ramp('#08060e', '#17112a', '#2a1f48', '#463a76', '#7c6cb4'),         // black glass with a violet glint
  jade: ramp('#0a1c20', '#123c36', '#22644e', '#46946a', '#8ac69a'),
  ivory: ramp('#3e2a30', '#7a6260', '#b8a48c', '#e2d6b6', '#fffbe8'),            // warm bone, old tusk
  horn: ramp('#140a10', '#2c1618', '#4a2a22', '#6e4430', '#946642'),
  ebony: ramp('#08060c', '#141018', '#221c28', '#342c3c', '#4c4256'),
  ash: ramp('#2a1a1c', '#523a2e', '#7e603e', '#a88a58', '#d2b880'),             // pale ash wood for hafts and stocks
  ray: ramp('#3a3848', '#6c6c7a', '#a4a2a8', '#d4d2cc', '#f4f2e8'),             // ray-skin under a wrap
  linen: ramp('#2e2632', '#5a4e54', '#8c7e78', '#bcae9c', '#e6dcc4'),
  plum: ramp('#1c0a1e', '#36123a', '#562054', '#7c3a6e', '#a8608c'),            // dyed cloth and lacquer, a redder purple than the scarf
  teal: ramp('#081822', '#0e2e38', '#16504e', '#2a7a6a', '#56aa8e'),
  ochre: ramp('#2a160e', '#5a3414', '#8e5a1c', '#c08a2c', '#e8be5a'),
};

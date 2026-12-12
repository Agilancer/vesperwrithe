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

// The beasts and the growing things (tools/art/foes/bats, beasts, insects, plants, slimes). Dark ends lean to plum and
// night blue like every ramp above; light ends lean warm on fur, leaf and flesh, to moon teal on stone, glass and gel.
export const FOES_BEASTS = {
  // wing and fur: bats' leather, the brood mother's mane, the vampire's wine-red; the harpy's slate pinions; the crow
  batFur: ramp('#120a16', '#22142a', '#382236', '#523444', '#6e4a52', '#8e6862'),
  batSkin: ramp('#1a0c1c', '#30162c', '#4c2238', '#6c3446', '#904e56', '#b8786c'),
  vamp: ramp('#1a0612', '#360a1e', '#5a1228', '#86202e', '#b23a36', '#de6a4c'),
  ember: ramp('#3a0e0a', '#7a1e0c', '#c04412', '#f08a22', '#ffc84e', '#fff0a6'),
  feather: ramp('#0e0c20', '#1c1a36', '#2e2c4e', '#46446a', '#646088', '#8a84a6', '#b6aec4'),
  crow: ramp('#08080e', '#10101e', '#1a1c32', '#282e4a', '#3c4868', '#5a6c8e'),
  beak: ramp('#2a1a12', '#4e3418', '#7e5a24', '#b48a36', '#e0be5c'),
  harpySkin: ramp('#2a1a26', '#4a2e3a', '#6e4a4e', '#946c62', '#bc957c', '#e0c0a0'),
  // weathered stone with lichen: gargoyles, grotesques, the chapel's cherubs
  grot: ramp('#121019', '#211d29', '#332e3b', '#4a4450', '#655e68', '#857d84', '#aaa1a2', '#d0c8c0'),
  lichen: ramp('#16201c', '#24362a', '#3a5236', '#587244'),
  // fur and hide
  rat: ramp('#120c16', '#211824', '#342630', '#4c3a40', '#685250', '#8a7064'),
  pink: ramp('#3a1424', '#64283a', '#94464e', '#c06e68', '#e4a08c', '#f8cab0'),
  wolf: ramp('#141220', '#24202f', '#38323f', '#524955', '#706570', '#958a90', '#c0b6b2'),
  hound: ramp('#0e0a14', '#1a1420', '#2a2030', '#3e3040', '#564456', '#74606c'),
  boar: ramp('#160c10', '#2a1816', '#42281e', '#5e3c28', '#7e5634', '#a27646'),
  bear: ramp('#140a10', '#261414', '#3c221c', '#563426', '#744c32', '#946a44'),
  cat: ramp('#1e0e14', '#3a1c1a', '#5e3420', '#88542a', '#b07a38', '#d4a452', '#f0cc7a'),
  ape: ramp('#100c14', '#1e1820', '#30282e', '#463a3e', '#5e5050', '#7c6a64'),
  apeSkin: ramp('#2a1824', '#46282e', '#6a4038', '#8e5e48', '#b2805c'),
  mole: ramp('#0e0a14', '#1a1424', '#2a2236', '#3c324a', '#544760'),
  quill: ramp('#1a1418', '#3a2e2c', '#6a5a4c', '#a8967c', '#dcd0b4', '#fbf4e0'),
  tusk: ramp('#4a3e40', '#857a72', '#c2b8a6', '#ece4cc'),
  claw: ramp('#16101a', '#2e2630', '#544a50', '#8a8282'),
  // chitin and wing
  beetle: ramp('#0a0c16', '#101c24', '#162e30', '#1e463c', '#2e6248', '#4c8650', '#84ae62'),
  wasp: ramp('#200a0c', '#4a160e', '#82300e', '#c06218', '#f0a030', '#ffdc6a'),
  sting: ramp('#0c0a12', '#16141e', '#22202c', '#34303e'),
  scorp: ramp('#1a0c10', '#381a14', '#5c3018', '#844c20', '#ac6e2e', '#d29a48', '#f0c872'),
  spider: ramp('#0c0814', '#181024', '#281a38', '#3c284c', '#563a62', '#76547a'),
  moth: ramp('#221a24', '#3e3038', '#5e4a4a', '#84685c', '#aa8c70', '#cfb48e', '#eedcb4'),
  mantis: ramp('#0a1612', '#12281c', '#1c4226', '#2c602e', '#468236', '#6ea442', '#a6c85a'),
  centi: ramp('#1a0810', '#361016', '#5a1c1c', '#823222', '#a8502c', '#cc7a3c'),
  grub: ramp('#2e2028', '#544040', '#806454', '#a88a6c', '#cab08a', '#e8d6b0'),
  fly: ramp('#0a0e16', '#121c26', '#1c3030', '#28483c', '#3c6646'),
  wingGlass: ramp('#2c3a5a', '#4a6488', '#7aa0be', '#b4d4e4', '#e6f6fa'),
  bile: ramp('#2a2a08', '#4e4c0e', '#7c7616', '#aaa224', '#d6cc44', '#f6ee8a'),
  // leaf, stem, petal, root and cap
  leaf: ramp('#0a1416', '#102822', '#18402c', '#245a34', '#367638', '#56963e', '#86b450', '#bcd270'),
  stem: ramp('#121410', '#1e2618', '#2e3c1e', '#425424', '#5c6e2c', '#7c8a3a'),
  petal: ramp('#24061a', '#4a0c28', '#7a1838', '#a82e44', '#d0524e', '#ee8466', '#fcbc8e'),
  violet: ramp('#160a26', '#2a1442', '#44205e', '#62307a', '#844696', '#a86aae', '#d09ac4'),
  root: ramp('#1e1218', '#382420', '#56382a', '#765036', '#986c46', '#ba8e5c', '#dcb67c'),
  bark: ramp('#100c14', '#1e1620', '#30222a', '#443034', '#5c423e', '#7a5a4c', '#9c785e'),
  spore: ramp('#30200e', '#5a4014', '#8a661c', '#b88e2a', '#dcb440', '#f4dc78', '#fff4bc'),
  cap: ramp('#22060e', '#480e16', '#76181c', '#a42c22', '#ce4a2c', '#ea7a42'),
  gill: ramp('#3a2a28', '#6a5248', '#9c826a', '#c8b08e', '#ece0c0'),
  thorn: ramp('#1a1014', '#34221e', '#56382a', '#7c5a3a', '#a4824e'),
  // gel, ooze, metal and fire
  slime: ramp('#081a18', '#0e2e28', '#164a36', '#226a3e', '#3a8e44', '#68b252', '#a8d672', '#e0f6b0'),
  acid: ramp('#141e0c', '#2a3a10', '#465816', '#6a7c1c', '#94a426', '#c2cc3a', '#ecf27e'),
  jelly: ramp('#100c28', '#1c1a4a', '#2c3070', '#3e4e98', '#5a7cc0', '#8ab2e0', '#c8e6f8'),
  tar: ramp('#060509', '#0c0a12', '#14121c', '#1e1c2a', '#2c2c40', '#464a64', '#6e7890'),
  mercury: ramp('#1a1e30', '#2e3650', '#4e5c7a', '#7c8ca8', '#b2c0d4', '#e2ecf4', '#ffffff'),
  slag: ramp('#1a0a0c', '#341410', '#56200e', '#8a3410', '#c45614', '#f08c22', '#ffc85a', '#fff2b0'),
  mold: ramp('#121614', '#1e2820', '#2e3c2c', '#425438', '#5c7046', '#7c8e58', '#a2b072'),
  cube: ramp('#0a1a20', '#10302e', '#18483e', '#24644c', '#38845c', '#5ea474', '#94c89a', '#d0ecd0'),
  ink: ramp('#05050c', '#0a0c1a', '#11162c', '#1a2244', '#263460', '#3a4c80'),
  eye: ramp('#5a4a52', '#94827e', '#cabcae', '#f2ead8'),
  iris: ramp('#3a0a10', '#7a1414', '#c03a1a', '#f08a2a', '#ffd25a'),
  bubble: ramp('#16304a', '#285676', '#4a86a2', '#84bccc', '#c6eaee', '#ffffff'),
  silk: ramp('#4a4658', '#8a8698', '#c6c2cc', '#eeeaf0'),
  chain: ramp('#0c0e18', '#1c2232', '#343e56', '#5a6a86', '#94a4b8'),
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

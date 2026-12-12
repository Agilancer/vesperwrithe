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

// The foes of the elements and the deep (tools/art/foes/{deep,drakes,demons,frost,sky}.mjs). Every ramp runs dark ->
// light; shadows sink to plum and night blue, lights warm towards torch and skin or cool to the moon's teal.
export const FOES_ELEMENTS = {
  // ---- the Drowned: wet greens and sea blues, coral fins, pale drowned flesh, bone-white barnacles
  gill: ramp('#0c1424', '#142c38', '#1c4644', '#2c6656', '#4c8c6c', '#8cbc8c'),        // fish-man hide
  belly: ramp('#262c40', '#44545e', '#6c8278', '#9cb494', '#d0e0b8'),                  // pale undersides, throats
  merrow: ramp('#0c1230', '#18244e', '#26406c', '#38608a', '#5888a8', '#96c0cc'),      // merrow blue
  fin: ramp('#240a24', '#4c1430', '#7c243c', '#b04446', '#dc7a5c', '#f8b07c'),         // coral fins and crests
  crab: ramp('#200a18', '#441222', '#741e26', '#a83828', '#d4642e', '#f29e54'),        // boiled-red shell
  toad: ramp('#12160e', '#222a16', '#38421e', '#545e26', '#7a8232', '#acaa54'),        // olive toad
  toadB: ramp('#382a26', '#64503a', '#968056', '#c6b07c', '#ece0b0'),                  // toad belly
  drown: ramp('#1a1a32', '#303654', '#505c78', '#7a8a9e', '#aebec4', '#dceae4'),       // drowned skin, blue-white
  wool: ramp('#121630', '#1e2848', '#2c3c64', '#42588a', '#6680b0'),                   // a sailor's sodden navy
  kelp: ramp('#0c1a14', '#16301e', '#22482a', '#336634', '#4e8640', '#7aa654'),
  eel: ramp('#120c1c', '#241c36', '#3a3454', '#585474', '#848498', '#bcbec6'),         // lamprey grey-violet
  barn: ramp('#262230', '#48444c', '#78746e', '#aea894', '#e2d8bc'),                   // barnacle and bone
  lure: ramp('#2a4a1c', '#5e8c2c', '#a8d850', '#eaffb0'),                              // the angler's light
  ink: ramp('#06040c', '#120a1c', '#20163a', '#342858'),
  water: ramp('#0c2246', '#1a4474', '#3474a4', '#72b0d2', '#c4ecee'),
  // ---- the Scaled: green bronze, ember reds, dusk-purple membranes, stone-grey basilisk, rooster comb
  scale: ramp('#0e1418', '#1a281e', '#2a4024', '#465e28', '#6e8432', '#a4ae4c'),
  scaleB: ramp('#382822', '#644830', '#966e40', '#c49e5e', '#eacc8a'),                 // lizard bellies and throats
  salam: ramp('#180812', '#360c16', '#641818', '#9c2c1a', '#d2561e', '#f6923a'),
  wyrm: ramp('#140a1a', '#2a1426', '#442238', '#683846', '#945656', '#c4866e'),
  web: ramp('#260a1a', '#4c1828', '#7c2c36', '#b04e44', '#d87a5c'),                    // wing membrane, lit through
  basil: ramp('#12121a', '#22262e', '#383e3e', '#565e50', '#7e866a', '#b2b690'),
  gaze: ramp('#2e3a0c', '#5c7a18', '#9cc436', '#d8f27a', '#f8ffd0'),
  chame: ramp('#0a1a1c', '#103028', '#18482e', '#286a34', '#4a9038', '#8cbc4c'),
  frill: ramp('#3a0c1c', '#741c22', '#b0401e', '#e07a24', '#f8b840', '#fff08a'),
  comb: ramp('#2a0614', '#560c1c', '#8a1624', '#c22a2a', '#ec5a3e'),
  plume: ramp('#2c2430', '#544a4c', '#86786a', '#b8a88a', '#e6dab4'),                  // cockatrice feathers
  shell: ramp('#120c10', '#241816', '#3a2618', '#583a20', '#7c562a'),                  // tortoise shell
  // ---- the Infernal: crimson hides, black iron, bull leather, a wine-velvet gown, bile and gremlin green
  imp: ramp('#1a0612', '#3a0c1c', '#661426', '#9a262e', '#ca4634', '#f07c4c'),
  hell: ramp('#0a0810', '#181020', '#2a1c2e', '#423040', '#664856', '#9a7276'),        // hell-forged iron
  brute: ramp('#120a10', '#26141a', '#40221e', '#623826', '#8a5634', '#b6824a'),
  horn: ramp('#262020', '#4e4234', '#867454', '#c0ac80', '#ece0bc'),
  lilac: ramp('#261230', '#462246', '#6e3860', '#9e5a7e', '#cc8a9c', '#f2c2c0'),      // the temptress's skin
  gown: ramp('#180616', '#320a28', '#561440', '#822256', '#b03e6e', '#d8709a'),
  gold: ramp('#3a200e', '#6e4214', '#a8701e', '#d8a436', '#f6d870'),
  grem: ramp('#12160e', '#222c14', '#3a4a1a', '#5a6e22', '#84962e', '#bcc256'),
  homun: ramp('#281a2a', '#4a2e44', '#76485c', '#a2727a', '#d0a49c', '#f2d6c2'),
  hound: ramp('#08060c', '#161018', '#261a22', '#3c2a32', '#5a4248'),
  bile: ramp('#1a200e', '#344416', '#566e1e', '#84a22a', '#bed64a'),
  gargo: ramp('#100e18', '#1e1c2a', '#302e40', '#46465a', '#62647a', '#8c90a2'),
  hellfire: ramp('#4a0a1c', '#8a1630', '#c8323a', '#f06c3c', '#ffb85a', '#fff0b0'),   // demon flame, redder than a torch
  // ---- the Rime: robes of frozen blue, starlight, snow, violet crystal, wolf grey, the aurora's green
  rimecloth: ramp('#0c1236', '#182856', '#28467c', '#446ea2', '#72a0c8', '#b6d8ea'),
  star: ramp('#2e2460', '#5c50a2', '#9a92d6', '#d8d4f4', '#fff8de'),
  snow: ramp('#26344e', '#425878', '#6a84a2', '#9cb6cc', '#d0e2ea', '#f6fcfc'),
  crys: ramp('#180e3a', '#301e66', '#523896', '#7c5cc0', '#ae92e0', '#e6d8fa'),
  wolf: ramp('#161a2c', '#2a3048', '#444e6a', '#6a7690', '#9ca8bc', '#d2dce6'),
  aurora: ramp('#0a2434', '#12504e', '#1e8070', '#40b488', '#94e6aa', '#e0ffd8'),
  moth: ramp('#241e38', '#443c60', '#706a8e', '#a2a0be', '#d6d6e8'),
  astro: ramp('#0a0a24', '#141640', '#20245e', '#30387c', '#48529c'),               // the astronomer's midnight robe
  // ---- the High Wind: blue-black ravens, crow grey, falcon tawny, storm violet, lightning, the gale's pale teal
  raven: ramp('#06050c', '#110e1c', '#1e1a2e', '#2e2c46', '#46486a', '#6a72a0'),
  crow: ramp('#0e0a10', '#1e1820', '#342c30', '#524842', '#7a6e60'),
  falcon: ramp('#180e10', '#341e1a', '#583422', '#84522e', '#b27c42', '#dcac6c'),
  cream: ramp('#4a3a36', '#7c6a5a', '#b0a084', '#dcd0b0', '#f8f0dc'),
  storm: ramp('#121226', '#222446', '#383c66', '#58608c', '#8890b4', '#c2cada'),
  bolt: ramp('#3e2c96', '#7c80ea', '#c0daff', '#ffffff'),
  gale: ramp('#1a2c3c', '#345466', '#628690', '#9cc0bc', '#dcf0e6'),
  kite: ramp('#280a14', '#4c1420', '#782a2a', '#a24a36', '#c87c52', '#ecb47a'),
  owl: ramp('#1a1212', '#382820', '#5c442e', '#846842', '#b2925a', '#dec48a'),
  harpy: ramp('#0e161e', '#1a2a36', '#2a424e', '#446266', '#688a80', '#a2bea6'),
  jelly: ramp('#26184a', '#46387a', '#7064a8', '#a49ed0', '#dad6f0'),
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

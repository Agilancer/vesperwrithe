// Master palette. Every ramp runs dark -> light and shifts hue as it climbs: shadows lean to plum and
// night blue, lights lean warm (torch, skin) or to the cold teal of the moon.
import { ramp, C } from './px.mjs';

export const INK = C('#140d1f');

export const HERO = {
  skin: ramp('#6e3440', '#a85c4e', '#d88f6a', '#f4c097', '#ffe3c6'),
  hair: ramp('#1f0f15', '#361a1a', '#4f2a1f', '#6b3f28', '#8c5a36'),   // dark brown: plum in the shadow, a warm chestnut crest
  buzz: ramp('#3e2724', '#56392f', '#704d3d'),              // the undercut: the same brown, shaved down to a shadow
  stubble: ramp('#583a42', '#7e5654', '#a27264'),           // a dark beard shadow along the jaw, chin and upper lip: the skin's own browns, greyed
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
  // Bellmourn's lights (tools/art/bm_kit.mjs), index-parallel to `stone`: stone in lamplight, a warm grey at the stone's
  // own values that tops out warm white (never gold); stone by a fire, orange falling off to ember red-brown
  lampstone: ramp('#120b14', '#231720', '#3a262a', '#5a3d32', '#7d5a3e', '#a47a48', '#c99f5e', '#e4c690'),
  firestone: ramp('#140a0e', '#2a1014', '#461a16', '#6a2818', '#92401c', '#b85c22', '#dc822e', '#f2a84a'),
  // limewash and daub by a fire, index-parallel to ARMS.linen and FOLK.cream
  fireplaster: ramp('#3e1c16', '#7a3a1c', '#b05a22', '#d8822e', '#f2aa4c'),
  // the half steps of the town's limewash: limeH[i] lies between ARMS.linen[i] and [i + 1] (creamH: FOLK.cream), for a
  // panel limed again later, or grimed at its foot, a half step off its neighbours
  limeH: ramp('#443a43', '#736666', '#a4968a', '#d1c5b0', '#f3e9d5'),
  creamH: ramp('#514333', '#7d6b4d', '#aa9670', '#d1c19b', '#f1e7c9'),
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

// The bosses of the observatory, the ramparts, the oubliette, the keep and the spire (tools/art/bosses/: observatory,
// ramparts, oubliette, keep, spire). Shadows lean to plum and night blue, lights to warm or to the moon's teal.
export const BOSSES_4 = {
  // the Starless Seer's cope: night indigo velvet, its lit folds going to a cold periwinkle
  seerRobe: ramp('#0e0a24', '#1a1446', '#28216a', '#38348e', '#4c52ac', '#6a7cc4', '#94b2dc'),
  // the Rampart Wyvern: black-green scale with a verdigris sheen, ochre belly plates, oxblood wing skin
  wyvHide: ramp('#0c0a14', '#141a24', '#1a2c30', '#244238', '#2f5a44', '#4a7a52', '#7aa064', '#b0c886'),
  wyvBelly: ramp('#2a1a1e', '#4a2e28', '#6e4834', '#946a44', '#bc9358', '#e0c080'),
  wyvWing: ramp('#1a0a18', '#2e1024', '#481a30', '#66283a', '#8a3c44', '#b05a4e'),
  // the Gaoler: sallow hide, black-brown leather, the soot of his furnace
  gaolSkin: ramp('#1e1418', '#3a2628', '#5a3c36', '#7c5848', '#9e7a5e', '#c0a07a'),
  gaolHide: ramp('#120a0e', '#22121a', '#361c22', '#4e2a2a', '#6a3e32', '#8a583e'),
  // the heralds' sable tabard (the others wear the keep's red and the vert of the grass ramp)
  sable: ramp('#0e0c16', '#1c1a2a', '#2e2c42', '#46465e', '#64667e', '#8c90a4'),
  // the Black Seneschal's blued black plate
  blackPlate: ramp('#08060e', '#120e1a', '#1e1828', '#2e2638', '#42384c', '#5e5266', '#8a7c8e'),
  // Velscour: grey-violet skin, silver hair, black-violet armour, a violet velvet cloak, the violet fire he calls
  velSkin: ramp('#2a1e34', '#4a3a58', '#726284', '#a090ac', '#cabcd2', '#ece4ee'),
  velHair: ramp('#3a3450', '#625c7a', '#948ea8', '#c4c0d0', '#eeeaf2'),
  velArmour: ramp('#0a0610', '#160c1e', '#24142e', '#341e42', '#4a2c58', '#663e72', '#8a5a90'),
  velCloak: ramp('#12061a', '#220a2e', '#361244', '#4e1c5c', '#6a2a74', '#8a3e8c', '#ae5aa6'),
  violetFire: ramp('#2a0a3a', '#5a1470', '#8a2aa6', '#b85ad0', '#e09af0', '#fff0ff'),
  // the Dark Lord unbound: black glass with violet deep in it
  obsidian: ramp('#06040a', '#100a18', '#1c1228', '#2a1c3a', '#3c2a50', '#56406a', '#7a5e8a'),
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

// ---- Bosses, part 1 (the road, the hall, the cloister, the undercroft, the chapel): tools/art/bosses/*.mjs. Each ramp runs
// dark -> light, its shadows leaning to plum and night blue, its lights warm (or to the moon's teal for the soulfire).
export const BOSSES_1 = {
  // the Sexton: a rusty black frock coat gone brown at the seams, grave-grey skin, a felt hat greened with mould
  sexCoat: ramp('#100a14', '#1e1420', '#2f1f26', '#45302d', '#5e4434', '#7c5e40'),
  sexSkin: ramp('#1e1a2a', '#363244', '#585466', '#857f84', '#b2aaa0', '#dcd2c0'),
  sexHat: ramp('#0e0c16', '#1a1a24', '#2a2c30', '#3e443c', '#5a6448'),
  // the Gatewarden: blackened plate worn bright at the edges, and the soulfire burning in the empty helm
  plate: ramp('#0b0a14', '#171a2a', '#262c42', '#3a4660', '#566886', '#8094b0', '#bccbdc'),
  soul: ramp('#0e2236', '#14485e', '#1e7c86', '#4cb8b0', '#9ae8d4', '#e8fff4'),
  // the Marble Warden: the gold that runs in its veins once it splits
  ichor: ramp('#4a2208', '#8a4a10', '#c8841c', '#f0c040', '#fff0a0'),
  // the Larder Butcher: pallid, bruised meat-pink skin, and a leather apron black with use
  meat: ramp('#2a1020', '#4e1e2e', '#7c3a40', '#a8605a', '#cc8c7a', '#ecbca0'),
  apron: ramp('#140c10', '#26161a', '#3c2420', '#583828', '#785034'),
  // the Hollow Abbess: the black habit, the wimple, the porcelain face, and the violet dark inside her
  habit: ramp('#07060e', '#100e1c', '#1a182c', '#28263e', '#3a3854', '#52506c'),
  wimple: ramp('#3a3a54', '#64667e', '#9a9cae', '#cccdd6', '#f0f0ee'),
  porcelain: ramp('#3c3040', '#6e6274', '#a89ea8', '#d8cfd0', '#fbf4ea'),
  hollow: ramp('#05030a', '#14081e', '#2a0e3a', '#4a1a5e', '#7a3088', '#b25ab4'),
};

// The bosses of the conservatory, the menagerie, the gallery of mirrors, the foundry and the clock tower
// (tools/art/bosses/{conservatory,menagerie,mirrors,foundry,clock}.mjs).
export const BOSSES_3 = {
  // Mother Nettle: briar stems going to plum in the dark, serrated nettle leaves, the bark of her face and root,
  // bone-yellow thorns, a bloom from plum to blush, and the pollen that glows in her eyes
  briar: ramp('#0b0f16', '#132020', '#1d3426', '#2b4c2c', '#456632', '#6e843a'),
  nettle: ramp('#0a1620', '#10302c', '#1a4a32', '#2c6a36', '#4e8c3c', '#88b04e'),
  root: ramp('#120a14', '#22121a', '#381e22', '#523026', '#6e4830', '#906638'),
  thorn: ramp('#3a2632', '#7a5e54', '#bba686', '#ece0ba'),
  bloom: ramp('#260822', '#521238', '#8c2452', '#c8466e', '#ec8c9c', '#ffd4c8'),
  pollen: ramp('#5e3a0c', '#a8781a', '#e8b832', '#fff094'),
  // The Chimera: a scarred tawny hide, a mane matted dark, the ram's wool and horn, the viper's scales and belly
  hide: ramp('#1a0e16', '#34201e', '#583826', '#82582e', '#a87e3c', '#cca45a'),
  mane: ramp('#0e0812', '#1e1018', '#341a1c', '#4e2a20', '#6c3e24'),
  wool: ramp('#2a2234', '#4e4454', '#7c7078', '#aaa098', '#d8d0bc'),
  horn: ramp('#2a1a1c', '#4e3428', '#7a5636', '#a88452', '#d4b47a'),
  scale: ramp('#08121a', '#102428', '#1a3a30', '#2a5638', '#46743c', '#789a4c'),
  belly: ramp('#4a3a2c', '#7e6a46', '#b4a066', '#ddd096'),
  // The Reflection: Lord Straker cast in shadow. shade runs night-violet to a cold rim; his scarf keeps a deep purple
  shade: ramp('#05040a', '#0b0914', '#141024', '#1f1838', '#2c2450', '#40366e', '#5e548e', '#8a82b4'),
  shadeScarf: ramp('#12061e', '#220a34', '#36104e', '#4e1c6a', '#6a2c8a'),
  shadeEye: ramp('#a01830', '#ff5a6a', '#ffd0d8'),
  // mirror glass under gilt: night blue in the depths, a cold sheen across the face
  mirror: ramp('#101628', '#1a2642', '#2a3e62', '#46628a', '#7896b4', '#b4d0e0', '#e6f4f4'),
  // The Forge Tyrant: black plate, iron at a dull red heat, molten metal, soot
  plate: ramp('#08070e', '#12121e', '#1e2032', '#30364c', '#4a5470', '#76849c'),
  heat: ramp('#2a0a0e', '#5a1410', '#8e2410', '#c4420e', '#ec7a1a'),
  molten: ramp('#8a2008', '#d4500c', '#fa9020', '#ffd050', '#fff6b0'),
  soot: ramp('#0a080e', '#16121c', '#241e28', '#36303c'),
  // The Pendulum Knight: polished brass and its tarnish, the enamel of a clock face, blued steel
  brass: ramp('#1a0e10', '#3a2216', '#6a4418', '#a07024', '#d0a038', '#f4d470', '#fff4c0'),
  enamel: ramp('#4a4452', '#8a8492', '#c8c2c0', '#f0ece0'),
  blued: ramp('#0a0c1c', '#141c36', '#1f2e56', '#2e467a', '#4a6aa0', '#7a9cc8'),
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

// The folk of Bellmourn (tools/art/folk.mjs): what they wear and the skins they wear it in. Same rule as every ramp: dark to
// light, shadows to plum or night blue, lights warm. Kept apart from the hero's petrol coat and purple scarf.
export const FOLK = {
  skinD: ramp('#24121a', '#3e1f20', '#5e3126', '#80482f', '#a2653e', '#c4875a'),   // deep brown skin (the smith, the lapidary)
  skinP: ramp('#262232', '#454056', '#6c667c', '#958ea0', '#bdb6c0'),               // the ash-wanderer's grey pallor
  olive: ramp('#151a12', '#232d18', '#34431f', '#4b5d2a', '#677a3a', '#8a9a58'),      // the smith's shirt
  apron: ramp('#1a0d0e', '#331a16', '#4e2a1c', '#6c3e24', '#8e5a32', '#b07e4c'),      // smith's leather, worn pale on the bib
  grey: ramp('#15141e', '#24232f', '#383747', '#4f4e62', '#6c6b80'),                  // trousers
  pink: ramp('#2c0c24', '#5a1844', '#8c2a66', '#bd4a8c', '#e27ab2', '#f8b4d4'),       // the smith's scarf: rose, never the hero's violet
  ochre: ramp('#24160a', '#47300e', '#6e4c16', '#987022', '#c09634', '#e2c060'),      // the lapidary's robe
  teal: ramp('#061614', '#0b2826', '#123e3a', '#1c5a52', '#2a7a6c', '#46a08a'),       // his turban and stole
  blonde: ramp('#2e1e0c', '#5a3e16', '#8a6420', '#b88e34', '#e0b858', '#f8e09a'),     // the apprentice's sandy hair
  indigo: ramp('#0e0a20', '#1a1438', '#281f56', '#3a2e78', '#52449a', '#7262b8'),     // the enchanter's robe
  cream: ramp('#3c3028', '#66563e', '#94805c', '#bfac84', '#e2d6b2'),                  // homespun linen
  black: ramp('#07060c', '#0f0e18', '#1a1826', '#282638', '#3c3a50'),                 // the ash-wanderer's coat
  slate: ramp('#0a0c16', '#141a2a', '#202a40', '#2e3c58', '#43567a'),                 // the armorer's tabard
};

// The garrison and the household (src/foes/{knights,servants,constructs,casters}.js): armour, livery, porcelain,
// clockwork and the coven's cloth and fire. Every ramp dark -> light, shadows to plum and night blue, lights warm or teal.
export const FOES_GARRISON = {
  // armour: cold blue steel for the rank and file, black steel for the great and the hollow, a burnished war-steel
  steel: ramp('#121424', '#23283f', '#38425f', '#56668a', '#8094b2', '#b6c8dc', '#eaf4fc'),
  black: ramp('#08070f', '#13121f', '#1f1f33', '#30334c', '#495070', '#727ea0', '#a8b6d0'),
  burnish: ramp('#1c1418', '#36282a', '#56423a', '#7c644e', '#a68a66', '#d2b88c', '#f6e6c0'),
  // the oath-light that walks the empty armour (eyes, seams, what escapes when it falls)
  oath: ramp('#14304a', '#1e5e86', '#36a0c8', '#82dcf0', '#e0fcff'),
  // livery: the castle's wine, a night-blue, a moss green; cloth for squires and sergeants
  wine: ramp('#1e0816', '#3c0e24', '#641a32', '#8e2c3e', '#b6504c'),
  nightblue: ramp('#0a0c1e', '#141a38', '#202c58', '#30437c', '#4c64a0'),
  moss: ramp('#0c140e', '#16261a', '#243a24', '#3a5430', '#58723e'),
  plume: ramp('#2a0610', '#5a0e1c', '#8e1c26', '#c4382e', '#ec6c44'),
  hide: ramp('#140a0c', '#2a1614', '#46261c', '#683c26', '#8c5a34', '#b07e4c'),
  // the household: a butler's black, a maid's grey-violet frock, linen, porcelain, rose silk, birch puppet-wood
  tails: ramp('#09080f', '#15131f', '#221f31', '#343047', '#4a4562', '#66607e'),
  frock: ramp('#140f22', '#251b38', '#3a2c52', '#54426e', '#72628c'),
  linen: ramp('#3e3c5a', '#6e7090', '#a4aac2', '#d4dae8', '#f8fbff'),
  porcelain: ramp('#2e2a3c', '#5a5468', '#8e8898', '#c4bec6', '#ece6e6', '#fffdf8'),
  rose: ramp('#26081e', '#4c1434', '#78244c', '#a43e62', '#cc6a7c', '#eea2a2'),
  birch: ramp('#1e1010', '#3a2216', '#603a22', '#8a5c34', '#b68650', '#dcb478'),
  motley: ramp('#1c0614', '#3e0a1e', '#6c1428', '#a0242e', '#d24a3a'),
  mustard: ramp('#2a1a08', '#4e360c', '#7c5a14', '#a8841e', '#d4b23a', '#f4dc70'),
  teal: ramp('#08161c', '#0e2a30', '#164446', '#24625c', '#3c8676'),
  // the wrought: brass, copper, clay and the furnace iron (ENV.iron and ENV.flame do the rest)
  brass: ramp('#22120a', '#422410', '#6a4016', '#966422', '#c08e36', '#e4bc5e', '#fce69a'),
  copper: ramp('#200a0c', '#401416', '#6a2a1c', '#985028', '#c4783c', '#e6a462'),
  clay: ramp('#1e0f12', '#3a1e1e', '#5e3428', '#844e36', '#a86c48', '#c88e62'),
  // the coven: a witch's violet-black, a cultist's ember red, a hexer's ash green, an astrologer's star blue,
  // a priest's gold-shot purple, an alchemist's oiled apron
  witch: ramp('#0c0812', '#1a1026', '#2a1a3c', '#3e2856', '#563c72', '#745a90'),
  ember: ramp('#1c060c', '#3a0a14', '#64121c', '#921e22', '#c03a2a', '#e86e3a'),
  ash: ramp('#0e1210', '#1a221e', '#2a362e', '#3e4e40', '#5a6a56', '#7e8c72'),
  star: ramp('#070a22', '#0e1640', '#18265e', '#26387e', '#3c54a0', '#5e7cc4'),
  vest: ramp('#14081c', '#28103a', '#401a58', '#5c2a78', '#7e4498'),
  apron: ramp('#140c0a', '#281a14', '#3e2a1e', '#58402a', '#76583a'),
  // what they throw and cast: hex green, frost, star-fire, storm, holy gold
  hex: ramp('#0a200e', '#16421a', '#2a7026', '#52a43a', '#94d65a', '#d8fca0'),
  frost: ramp('#0e1c3a', '#1c3e6a', '#3474a0', '#6cb0d0', '#b4e4ee', '#f4ffff'),
  starfire: ramp('#2a1a50', '#4a3a9a', '#7c74dc', '#b4b4f8', '#ecf0ff'),
  storm: ramp('#1a1a4a', '#2c3a8a', '#4c7ad0', '#94c4f4', '#e8f8ff'),
  holy: ramp('#4a2e0e', '#8a6420', '#c8a038', '#f0d87a', '#fffadc'),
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

// The second set of bosses (the stacks, the laboratory, the aqueduct, the ossuary, the armoury). Each ramp runs dark to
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
  hell: ramp('#0e0a14', '#221830', '#3a2a42', '#5a4258', '#86627a', '#b88e94'),        // hell-forged iron (lifted: it read as a hole against the keep's walls)
  brute: ramp('#120a10', '#26141a', '#40221e', '#623826', '#8a5634', '#b6824a'),
  horn: ramp('#262020', '#4e4234', '#867454', '#c0ac80', '#ece0bc'),
  lilac: ramp('#261230', '#462246', '#6e3860', '#9e5a7e', '#cc8a9c', '#f2c2c0'),      // the temptress's skin
  gown: ramp('#180616', '#320a28', '#561440', '#822256', '#b03e6e', '#d8709a'),
  gold: ramp('#3a200e', '#6e4214', '#a8701e', '#d8a436', '#f6d870'),
  grem: ramp('#12160e', '#222c14', '#3a4a1a', '#5a6e22', '#84962e', '#bcc256'),
  homun: ramp('#281a2a', '#4a2e44', '#76485c', '#a2727a', '#d0a49c', '#f2d6c2'),
  hound: ramp('#08060c', '#161018', '#261a22', '#3c2a32', '#5a4248'),
  bile: ramp('#1a200e', '#344416', '#566e1e', '#84a22a', '#bed64a'),
  gargo: ramp('#14121e', '#282638', '#403e54', '#5c5e74', '#7e8298', '#aab0c2'),   // lifted for contrast against dark stone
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

// ---- the bosses of five districts of Phobos (the Bone Yards, the Barracks Ward, the Mages' Rise, Dukes' Row, the
// Castle Approach): blackened plate, Velscour's blood red, grave flesh, wolf's fur and the Rise's cold fire.
export const PHOBOS_B2 = {
  plate: ramp('#07070e', '#12121e', '#20202f', '#333447', '#4d4f66', '#737891', '#a8aec0'),     // blackened plate: a cold grey crest on the lit edge
  red: ramp('#1a0410', '#3a0818', '#621024', '#8e1c2c', '#bc3438', '#e2684e'),                  // his blood-red livery
  fur: ramp('#0a070c', '#1a1218', '#2c2026', '#423236', '#5e4a46', '#806a5c', '#a68e78'),       // the hound's grizzled coat
  pale: ramp('#2a1828', '#4e3240', '#7a5660', '#a8848a', '#d2b6b2', '#f0e0d6'),                 // a duke's powdered skin
  cold: ramp('#061220', '#0c2c3c', '#145252', '#20806e', '#40b494', '#8ee8c4', '#e4fff0'),       // the Rise's cold fire
  grave: ramp('#120c14', '#221824', '#382a34', '#544248', '#74625e', '#988676', '#beae96'),      // grave flesh gone to clay
  hedge: ramp('#040c0c', '#081a16', '#10281e', '#1a3a26', '#285030', '#3c6a3a'),                // clipped yew in the dark
};

// ---------------------------------------------------------------------------------------------------------------
// The castle foes' ramps, graded to the first three risen dead (ZOMBIE above), whose ramps set the look of the game:
// a darkest tone that still reads above the ink outline (theirs start at a value of 22 to 46, never near black), a
// lightest tone bright enough to sit just under the hero, and a hue that shifts as the ramp climbs (art bible rule 1):
// shadows lean to plum or night blue, lights lean warm, or to the moon's teal on cold materials. The foes' ramps were
// written darker and flatter than that (many started below the outline and climbed in one hue), so their bodies sank
// into the back wall. grade() re-seats each ramp in that window and gives it the shift; the spacing between a ramp's
// steps is kept, so every painter's banding stays where it was drawn. Ramps that are light themselves (fire, ghost
// light, glass, slime) are left as written, and so are the hollows.
const _lum = (r, g, b) => r * 0.3 + g * 0.59 + b * 0.11;
const _GLOW = /ember|fire|flame|bolt|lure|gaze|star|soul|ecto|ghost|spark|aurora|hex|holy|storm|frost|eye|iris|bubble|wingGlass|silk|mercury|acid|slime|jelly|cube|water|gale|web|heat|molten/i;
const _DARK = /black|ink|tar|ebony|crow|raven|hound|obsidian|soot|shade|night|mole|gargo|hood|marrow|sting|spider|fly|astro|shell|witch|tails|vest|apron|hell\b|hell$/i;
function grade(R, name) {
  if (_GLOW.test(name) || R.length < 3) return R;
  const px = R.map((c) => [c & 255, (c >> 8) & 255, (c >> 16) & 255]), L = px.map((p) => _lum(...p)), n = R.length;
  if (L[n - 1] < 65) return R;   // a ramp that never leaves the dark is a hollow (sockets, rib gaps, ink): it stays one
  const dark = _DARK.test(name), B = Math.max(L[0], dark ? 18 : 24), T = Math.max(L[n - 1], dark ? 112 : 138);
  return px.map((p, i) => {
    const pos = (L[i] - L[0]) / Math.max(1, L[n - 1] - L[0]), target = B + (T - B) * pos;
    // the hue shift: shadows to plum (warm materials) or night blue (cold ones), lights to torch-warm or moon teal
    const warm = p[0] >= p[2], sh = warm ? [58, 22, 74] : [24, 30, 86], li = warm ? [255, 214, 150] : [176, 240, 226];
    const ws = (1 - pos) * (1 - pos) * 0.42, wl = pos * pos * 0.22;
    let c = [0, 1, 2].map((k) => p[k] * (1 - ws - wl) + sh[k] * ws * (L[i] + 12) / _lum(...sh) + li[k] * wl * L[i] / _lum(...li));
    // bring it to its value, keeping the hue: scale, then let any channel that clips spill into white
    for (let it = 0; it < 4; it++) { const l = _lum(...c) || 1, k = target / l; c = c.map((v) => v * k); const over = Math.max(...c) - 255; if (over > 0) c = c.map((v) => Math.min(255, v + over * 0.35)); }
    const [r, g, b] = c.map((v) => Math.max(0, Math.min(255, Math.round(v))));
    return ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0;
  });
}
// the ramps as written, for painters that borrow them for things that are not castle foes (doors, the woods, the
// Phobos bosses): the grade is the foe families' look, so it is not passed on to them
const _raw = (set) => Object.fromEntries(Object.entries(set).map(([k, v]) => [k, Array.isArray(v) ? v.slice() : v]));
export const FOES_BEASTS_RAW = _raw(FOES_BEASTS), FOES_DEAD_RAW = _raw(FOES_DEAD), FOES_ELEMENTS_RAW = _raw(FOES_ELEMENTS), FOES_GARRISON_RAW = _raw(FOES_GARRISON);
for (const set of [FOES_BEASTS, FOES_DEAD, FOES_ELEMENTS, FOES_GARRISON]) for (const k of Object.keys(set)) if (Array.isArray(set[k]) && set[k].every((v) => typeof v === 'number')) set[k] = grade(set[k], k);

// the Pack's second coats (tools/art/foes/_beast_*.mjs), so the beasts are not one brown: the boar's black-brown, the
// twin-headed dog's oxblood brindle, the leopard's cold dun
export const PACK = {
  boar: ramp('#0e0a0e', '#1c1416', '#2c2020', '#40302c', '#584438', '#746052'),
  oxblood: ramp('#14080e', '#280e14', '#42161a', '#602422', '#82362c', '#a6543c'),
  dun: ramp('#14101a', '#272028', '#40373a', '#5c524e', '#7a6e62', '#9a8e7a', '#bfb49a'),
};

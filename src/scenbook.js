// The book of scenarios: which room springs what, laid over the rooms once their areas have built them (src/castle.js
// CastleRoom.build calls applyScen). An entry is a scenario of its own (it has a type: src/scenario.js, src/scengames.js),
// a change to the one the area gave the room (no type), or null: the room springs nothing. Places are in tiles, [x, the
// row of the floor]. The rules (docs/LEVEL_DESIGN.md, docs/GAMEPLAY_BIBLE.md): two to four an area, never two sealed rooms
// side by side, no kind twice running in the order he meets them, never a room where one of the castle's scenes stands, and
// the first of each new kind somewhere roomy and easy. node tools/check_scen.mjs holds them.
import { TILE } from './rooms.js';

export const SCENBOOK = {
  // ---- the city of Phobos
  barbican_1: { waves: [[{ kind: 'redspear', at: [40, 48] }, { kind: 'redspear', at: [118, 48] }], [{ kind: 'redbow', at: [86, 32] }, { kind: 'redspear', at: [84, 23] }, { kind: 'redsword', at: [124, 48] }], [{ kind: 'sergeant', at: [100, 48], elite: true }, { kind: 'redspear', at: [36, 48] }]] },   // (the second wave holds the wall: a bow at the turn of the stair, a spear on the hoarding)
  barbican_2: { type: 'volley', archer: 'redbow', text: 'THE TOLL-KEEPERS WANT A TARGET, AND IT IS YOU. LEAP THE LOW BOLT, DUCK UNDER THE HIGH. FOUR IN THE MARK AND THEY HAVE WON.' },
  mines_c: { type: 'ward', gins: 1, title: 'THE POWDER', text: 'SOMETHING SMALL HAS FOUND THE POWDER HOUSE, AND IT HAS BROUGHT A LIGHT. KEEP THEM OFF THE KEGS.', note: 'KEEP THEM OFF THE POWDER', won: 'THE POWDER IS DRY', lost: 'THEY HAVE LIT IT. IT WAS SAND', keep: { x: 812, y: 320, w: 112, h: 68, hp: 12, light: 84 },
    waves: [[{ kind: 'gremlin', at: [92, 23] }, { kind: 'gremlin', at: [28, 23] }], [{ kind: 'gremlin', at: [28, 23] }, { kind: 'bombardier', at: [96, 23] }, { kind: 'gremlin', at: [90, 23] }], [{ kind: 'gremlin', at: [94, 23] }, { kind: 'gremlin', at: [26, 23] }]] },
  mines_6: { type: 'lost', gins: 1, pool: ['mole', 'rat'], title: 'THE LAST SHIFT', text: 'ONE OF THE MEN NEVER CAME UP. HE GOES WHERE YOU GO. SEE HIM TO THE FAR DOOR BEFORE THEY PUT OUT HIS THREE LIGHTS.' },
  mines_9: { type: 'keystone', gins: 1, pool: ['rat'], title: 'THE OLD MEN\'S STONE', text: 'THEY LEFT ONE STONE IN TO HOLD THE HILL UP, AND THEY LEFT IT FOR A REASON. TAKE IT, AND RUN BACK THE WAY YOU CAME.', note: 'TAKE THE STONE' },
  carnival_5: { type: 'dance', gins: 1, zone: [46, 30, 134, 48], pool: ['jester', 'doll', 'marionette'], title: 'THE GRAND PARADE', text: 'THEY WERE TOLD TO KEEP TIME WITH THE STAR TURN. THAT IS YOU. THEY MOVE WHEN YOU MOVE, AND THE TUNE IS NOT A LONG ONE.' },
  carnival_b: { type: 'volley', gins: 1, archer: 'knifeman', title: 'SIX SHOTS A PENNY', text: 'YOU ARE THE DUCK. LEAP THE LOW ONE, DUCK UNDER THE HIGH. FOUR IN THE MARK AND THE HOUSE HAS WON.', won: 'THE DUCK HAS WON', lost: 'A COCONUT FOR THE HOUSE' },
  carnival_d: { type: 'breath', kind: 'doll', pool: ['candlepage', 'jackbox'], title: 'AS LIKE AS LIFE', text: 'ONE OF THE FIGURES IS NOT WAX. TURN YOUR BACK AND IT COMES ON. TURN ROUND AND TELL IT SO.' },
  chainmarket_9: { type: 'thief', kinds: ['snatcher'], text: 'A CUTPURSE HAS THE MARKET\'S PRIZE. CUT IT OFF, AND SHAKE IT LOOSE BEFORE IT FINDS THE DOOR.' },
  cinder_6: { type: 'keystone', pool: ['snatcher', 'burnt'], title: 'THE LAST PROP', text: 'THE FIRE LEFT ONE STONE HOLDING THESE WALLS UP. TAKE IT, AND RUN BACK THE WAY YOU CAME.', note: 'TAKE THE STONE' },
  rookeries_4: { type: 'souls', pool: ['snatcher', 'knifeman'], max: 2, time: 3600 },
  rookeries_8: { sands: [[15, 19], [29, 15], [50, 17]] },
  barracks_8: { type: 'duel', kinds: ['ironsword', 'redhalberd'], life: 11, title: 'THE DRILLMASTER', text: 'HE WILL FIGHT YOU ALONE, AS HE FOUGHT THEM ALL. LAY HIM LOW BEFORE HE HAS TOUCHED YOU FOUR TIMES.' },
  boneyards_2: { type: 'procession', life: 5, bearers: ['boneguard'], pool: ['risen', 'gravehound'], bier: 'boneyards:large/lg_bier_herse' },
  boneyards_8: null,   // (it lay beside the ambush of the next yard)
  wharf_7: null, wharf_9: null,
  wharf_8: { type: 'tide', wheel: [20, 23], zone: [0, 50, 39, 73], pool: ['drowned', 'knifeman'], points: [[6, 48], [34, 48], [6, 23], [34, 23]], text: 'THE RIVER IS COMING IN AND THE DOORS ARE SHUT. CLIMB TO THE WHEEL AND TURN IT.' },
  wharf_b: { type: 'lost', zone: [13, 2, 106, 23], pool: ['drowned', 'knifeman'], text: 'ONE THE RIVER TOOK WANTS TO GO HOME. IT GOES WHERE YOU GO. SEE IT TO THE FAR DOOR BEFORE THEY PUT OUT ITS THREE LIGHTS.' },
  magesrise_2: { type: 'wager', dealer: 'jackofclubs' },
  magesrise_6: { type: 'shadow', zone: [0, 38, 118, 48] },
  tanners_7: { type: 'procession', bearers: ['plaguedead'], pool: ['bonewitch', 'plaguedead'], title: 'THE PLAGUE BIER', text: 'THE SICK ARE CARRYING ONE OF THEIR OWN OUT, AND HE IS NOT QUITE DEAD. DO NOT LET THE BIER THROUGH THE FAR DOOR.' },
  inverted_2: { type: 'volley', gins: 1, zone: [0, 27, 79, 48], archer: 'crossbowman', title: 'SHOT FROM THE MIRROR', text: 'TWO BOWS THAT NEVER MISSED IN THE CASTLE. HERE THEY AIM AT WHERE YOU ARE NOT. LEAP THE LOW ONE, DUCK UNDER THE HIGH.' },
  inverted_6: { type: 'breath', gins: 1, kind: 'mirror', pool: ['valet', 'maid'], title: 'WHICH OF YOU IS REAL', text: 'ONE OF THE FIGURES CAME OUT OF ITS GLASS. TURN YOUR BACK AND IT COMES ON. TURN ROUND AND TELL IT SO.' },
  inverted_d: { type: 'dance', gins: 1, zone: [22, 28, 70, 48], pool: ['waltzer', 'footman', 'maid'], title: 'THE COURT DANCES', text: 'HE HAS TOLD THEM TO DO AS HE DOES. HE MEANT THE OTHER ONE. THEY MOVE WHEN YOU MOVE, AND THE TUNE IS NOT A LONG ONE.' },
  dukesrow_a: { type: 'dance', pool: ['redsword', 'bravo', 'watchman'] },
  gardens_a: { type: 'thief', zone: [1, 26, 78, 48], kinds: ['snatcher'], title: 'THE EGG THIEF', text: 'ONE OF THE ROOF KING\'S MEN HAS HIS CAP FULL OF EGGS, AND THE PRIZE UNDER THEM. CUT HIM OFF, AND SHAKE IT LOOSE BEFORE HE FINDS THE DOOR.' },
  gardens_3: { type: 'hunt', gins: 1, zone: [48, 2, 117, 23], title: 'THE POACHER', text: 'A POACHER HAS COME FOR HIS GRACE\'S BEASTS, AND NOBODY HAS TOLD HIM WHICH ONES ARE HEDGES. RUN HIM DOWN.', note: 'RUN THE POACHER DOWN', won: 'THE BEASTS ARE SAFE',
    mark: { kind: 'bravo' }, spots: [[98, 23], [60, 23]], guard: [{ kind: 'snatcher', dx: 48 }, { kind: 'knifeman', dx: -48 }], pool: ['snatcher', 'knifeman'], points: [[52, 23], [66, 23], [82, 23], [104, 23], [112, 23]], max: 3, every: 140 },
  sunken_4: { type: 'souls', gins: 1, zone: [36, 2, 78, 23], pool: ['drowned', 'dockhook'], max: 2, time: 3600, title: 'THE LAMPLIGHTERS', text: 'FIVE OF THEM WENT DOWN WITH THEIR LAMPS LIT AND HAVE NOT FOUND THE STAIR. BRING THEIR LIGHTS TO THE LAMP. A BLOW WILL SHAKE ONE LOOSE.' },
  sunken_7: { type: 'wager', zone: [10, 3, 70, 21], dealer: 'jackofclubs', title: 'THE OLDEST REGULAR', text: 'HE HAS PLAYED FOR DRINKS SINCE THE FLOOD AND HAS NOT YET BEEN SERVED ONE. THE PURSE GOES UNDER ONE CHEST OF THE THREE. FOLLOW IT.' },
  approach_a: { type: 'duel', kinds: ['blackknight'], title: 'THE BLACK KNIGHT', text: 'HE HAS HELD THIS STAIR AGAINST BETTER MEN. LAY HIM LOW BEFORE HE HAS TOUCHED YOU FIVE TIMES.', life: 3.4, touches: 5 },
  // ---- the castle
  cloister_d: { type: 'breath', kind: 'squire', pool: ['knitbones', 'chatterskull'], title: 'THE STONE SQUIRES' },
  undercroft_t: null,
  undercroft_m: { type: 'tide', wheel: [8, 23], zone: [0, 76, 39, 98], pool: ['rat', 'slime'], points: [[8, 73], [32, 73], [8, 48], [32, 48], [32, 23]], time: 2300, text: 'THE CELLAR DRAINS HAVE BURST AND THE DOORS ARE SHUT. CLIMB TO THE WHEEL AND TURN IT.' },
  chapel_1d: { type: 'souls', pool: ['chorister', 'corpsecandle'], lights: [[6, 23], [20, 23], [35, 35], [10, 12], [30, 48]], title: 'THE ALTAR LIGHTS', text: 'THE ALTAR LAMP HAS LOST ITS LIGHTS. BRING THEM HOME BEFORE THE BELL. A BLOW WILL SHAKE ONE LOOSE.' },
  chapel_1e: { type: 'procession', bearers: ['flagellant'], pool: ['chorister', 'shade'], title: 'THE MASS OF THE DEAD', bier: 'chapel:scenery/hand_bier' },
  stacks_20: { type: 'souls', pool: ['inkshade', 'corpsecandle'], time: 3900, lamp: 'stacks:scenery/floor_lantern', title: 'THE READING LIGHTS', text: 'THE READING LAMP HAS LOST ITS LIGHTS. BRING THEM HOME BEFORE THE BELL. A BLOW WILL SHAKE ONE LOOSE.' },
  stacks_21: null,     // (it lay beside the drawers of the Index)
  lab_2m: null,        // (it lay beside the furnace)
  lab_2t: { type: 'thief', zone: [36, 2, 79, 23], kinds: ['gremlin'], title: 'THE FOREMAN\'S CUT', text: 'A GREMLIN HAS THE PRIZE AND IT WILL NOT FIGHT. CUT IT OFF, AND SHAKE IT LOOSE BEFORE IT FINDS THE DOOR.' },
  ossuary_3m: { type: 'lost', pool: ['knitbones', 'boneshield'], text: 'ONE OF THE DEAD HERE WAS NEVER WRITTEN DOWN. IT GOES WHERE YOU GO. SEE IT TO THE FAR DOOR BEFORE THEY PUT OUT ITS THREE LIGHTS.' },
  armoury_4a: { type: 'volley', archer: 'crossbowman' },
  conservatory_4u: { type: 'souls', pool: ['moth', 'wasp', 'bramble'], title: 'THE FIREFLIES', text: 'THE LAMP IS DARK AND ITS FIREFLIES ARE OUT. BRING THEM HOME BEFORE THE BELL. A BLOW WILL SHAKE ONE LOOSE.' },
  menagerie_57: { type: 'thief', kinds: ['ape'], title: 'THE APE HAS IT', text: 'THE APE HAS THE PRIZE AND IT WILL NOT FIGHT. CUT IT OFF, AND SHAKE IT LOOSE BEFORE IT FINDS THE DOOR.' },
  mirrors_65: { type: 'dance', pool: ['footman', 'valet', 'doll'], title: 'THE LAST BALL' },
  mirrors_60: { type: 'shadow', zone: [98, 2, 158, 23] },
  foundry_6n: { type: 'keystone', pool: ['gremlin'], title: 'THE CENTRE PROP', text: 'ONE STONE HOLDS THE CASTING HALL UP. TAKE IT, AND RUN BACK THE WAY YOU CAME.', note: 'TAKE THE STONE' },
  foundry_6i: { sands: [[27, 17], [92, 17]] },
  clock_77: { time: 1050, sands: [[79, 18], [30, 23], [120, 23]] },
  clock_73: { type: 'dance', pool: ['ballerina', 'footman', 'doll'], title: 'THE MUSIC BOX' },
  observatory_7g: { type: 'wager', dealer: 'illusionist' },
  ramparts_88: { type: 'duel', kinds: ['axeknight', 'lancer'], title: 'THE CASTELLAN' },
  oubliette_8x: { type: 'procession', bearers: ['convict'], pool: ['chatterskull', 'knitbones'], title: 'THE CONDEMNED MAN' },
  oubliette_8t: { type: 'breath', kind: 'headsman', pool: ['knitbones', 'chatterskull'], title: 'THE STONE HEADSMEN' },
  keep_99: { type: 'breath', kind: 'hollowplate', pool: ['knitbones', 'chatterskull'], title: 'THE EMPTY ARMOUR', text: 'ONE OF THESE SUITS IS NOT EMPTY, AND IT MOVES WHEN YOU LOOK AWAY. STRIKE ONLY THAT ONE.', won: 'THE REST ARE EMPTY', lost: 'AN EMPTY SUIT' },
  spire_9u: { type: 'shadow', glasses: 4, hp: 3 },
};

// tiles to pixels: a place is the middle of its column, on its row
const at = ([x, y]) => [x * TILE + 8, y * TILE], LISTS = ['lights', 'points', 'sands', 'spots'], ONES = ['light', 'wheel'];
export function applyScen(r) {
  if (!(r.id in SCENBOOK)) return; const q = SCENBOOK[r.id]; if (!q) { r.scen = null; return; }
  const o = { ...q }; for (const k of LISTS) if (o[k]) o[k] = o[k].map(at); for (const k of ONES) if (o[k]) o[k] = at(o[k]);
  if (o.waves) o.waves = o.waves.map((w) => w.map(({ at: q, ...f }) => (q ? { ...f, x: at(q)[0], y: at(q)[1] } : f)));
  r.scen = o.type ? o : r.scen ? { ...r.scen, ...o } : r.scen;
}

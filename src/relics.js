// What he keeps: the castle's relics and the keys and tokens the lords of Phobos hold. Read by the notice that says what
// he has just picked up (ui.js drawGot) and by the Relics page of the book. Each sets a flag on the save (`abil`), as
// before. Two of the city's "relics" were never things to carry: the Barbican's winch and the Drowned Wharf's sluice
// headstock are machines built into their rooms (MECH): he hauls the lever or turns the wheel where it stands (enemies.js),
// and the game says what that did. They set their flags the same way, but they are not kept in the book.
import { ART } from './assets.js';
import { RELICS } from './state.js';
import { ABILITIES, AREA } from './castle.js';
import { ROOMS } from './rooms.js';

export const MECH = {
  ph_winch: {
    look: 'winch', verb: 'HAUL', frames: 4, off: 60, title: 'The Barbican Winch', done: 'HAULED',
    did: 'THE CHAINS RUN OUT AND THE INNER PORTCULLISES OF THE BARBICAN GO UP. THE WAYS ON TO THE CHAINMARKET, THE CINDER QUARTER AND THE ROOKERIES ARE OPEN. SOMEWHERE IN THE CITY A BITTEN COPPER CHANGES HANDS.',
    still: 'THE LEVER IS HAULED DOWN AND THE CATCH IS OUT. THE INNER GATES ARE UP.',
  },
  ph_sluice: {
    look: 'sluice', verb: 'TURN', frames: 13, off: 36, title: 'The Sluice Wheel', done: 'TURNED',
    did: 'THE SLUICES OPEN AND THE LOCK DRAINS. ITS GATE STANDS ABOVE THE MUD NOW: THE WAY DOWN TO TANNERS\' STEPS IS OPEN. ON THE FAR SIDE A GREEN LAMP IS LIT, AND PUT OUT.',
    still: 'THE WHEEL IS TURNED HALF ROUND AND THE STEM STANDS HIGH. THE LOCK IS EMPTY.',
  },
};
// what each thing looks like, for the book (what it does is its `text`, in castle.js and phobos.js)
export const LOOK = {
  raven: "A RAVEN'S FEATHER, BLUE-BLACK AND LIGHT AS NOTHING.", slide: 'A BRONZE SERPENT THAT BITES ITS OWN TAIL, AS THE LOW ROAD COMES ROUND.',
  sigil: 'A MEDALLION OF BLACK IRON, THE BELL OF VELSCOUR RAISED ON ITS FACE.', glass: 'A BRASS-RIMMED LENS ON AN ASH HANDLE.',
  mist: 'A PHIAL WITH A WHITE MIST TURNING IN IT.', tide: 'A SEA-BLUE PEARL IN AN OPEN SHELL.', dive: 'A BLACK IRON PLUMMET WITH A BONE COLLAR.',
  kick: 'A LEATHER BOOT, IRON-CAPPED AT THE TOE AND SPURRED.', grapple: 'A THREE-PRONGED HOOK, A BRIAR WOUND UP ITS SHANK.', wolf: "A WOLF'S FANG ON A LEATHER CORD.",
  shade: 'A HALF MASK OF BLACK LACQUER. ITS EYES ARE COLD LIGHT.', ward: 'A GOLD AMULET WITH A LIVE COAL FOR A STONE.', leap: 'A SILVER ANKLET, A SMALL WING RISING FROM IT.',
  wing: "A BAT'S WING, THREE LONG FINGERS AND THE SKIN BETWEEN.", gaolkey: 'A GREAT IRON KEY, COLD AND HEAVY.', lantern: 'A BLACK IRON LANTERN. A PALE SOUL BURNS IN IT.',
  ph_skim: 'A PAIR OF HEEL-IRONS, FLAT AND ROUND AND WORN SMOOTH AS RIVER STONES. THE COBBLER HAD BEEN MEANING TO TRY THEM.',
  ph_tumble: 'A SASH OF RED SILK, SINGED AT ONE END. ITS OWNER WAS NEVER ONCE CAUGHT BY ANYONE PAID TO CATCH HIM.',
  ph_twin: 'A HAND MIRROR WITH NOTHING IN THE GLASS. WHAT WAS IN IT IS STANDING BEHIND YOU, AND MEANS WELL.',
  ph_break: 'A PAIR OF HEEL-IRONS, THICK AS A HORSE\'S SHOE AND MADE BY A MAN WHO MADE HORSES\' SHOES. THE LEFT ONE HAS A FLOOR STILL ON IT.',
  ph_spring: 'A PAIR OF HEEL-IRONS, A COIL OF WATCH STEEL LET INTO EACH. A GARDENER WORE THEM WHO HAD NO LADDER LONG ENOUGH.',
  ph_curfew: "A PASS UNDER THE CHAIN DUKE'S RED SEAL. THE PENNYLESS FORGE THEM; THIS ONE IS REAL.", ph_pennyless: 'A BITTEN COPPER: THE MARK OF THE PENNYLESS, WHO HIDE THE HUNTED IN THE CINDER QUARTER.', ph_rook: 'AN IRON KEY ON A CORD, A BLACK BEAD ON IT.',
  ph_parade: "GENERAL VARKOTH'S SEAL, IN RED WAX. THE BARRACKS OBEY IT WITHOUT READING IT.", ph_charnel: 'A KEY OF BONE WITH A SKULL FOR ITS BOW. THE ASHWARDENS CARRY THEIR DEAD OUT BY IT, TO BURN.', ph_quiet: "A LETTER UNDER THE QUIET WATCH'S GREEN SEAL. IT SAYS ONLY: HE IS ONE OF OURS.",
  ph_wards: "A SHARD OF BLUE WARD-GLASS, TAKEN FROM ITS WARDEN. THE CITY'S STOLEN MAGIC STIRS IN IT.", ph_gilded: "A GILDED KEY. DUKE ORMOLU DINED AT THE CASTLE ON IT, AND NEVER ASKED WHAT WAS SERVED.",
};
// how a relic that teaches a move is used, in the keys he plays on (L is input.js label)
export const HOW = {
  ph_skim: (L) => '↓ + ' + L('jump') + ' OVER WATER',
  ph_tumble: (L) => L('dash') + ' IN THE AIR, AND THE WAY YOU WANT TO GO',
  ph_twin: (L) => L('attack') + ', AND IT STRIKES AFTER YOU',
  ph_break: (L) => '↓ + ' + L('jump') + ' OVER BAD BOARDS',
  ph_spring: (L) => '↓ + ' + L('jump') + ' IN THE AIR, AND HOLD IT',
  slide: (L) => '↓ + ' + L('dash'), raven: (L) => L('jump') + ' IN THE AIR', tide: (L) => L('jump') + ' UNDER WATER TO SWIM',
  dive: (L) => '↓ + ' + L('attack') + ' IN THE AIR', kick: (L) => L('jump') + ' AGAINST A WALL', grapple: () => '↑ IN THE AIR UNDER A RING',
  shade: (L) => L('dash') + ' INTO A SPIRIT GATE', leap: (L) => '↓, THEN ↑ + ' + L('jump'), wing: (L) => L('jump') + ' AGAIN AND AGAIN IN THE AIR',
};
const NOT_KEPT = new Set(['life', 'mana', 'keepboss']);
export const infoOf = (k) => ABILITIES[k] || RELICS[k] || { name: k, text: '' };
export const isCity = (k) => k.startsWith('ph_');
// the picture of a relic: the relics atlas has the castle's, the phobos atlas the city's keys (and the props atlas the
// raven, drawn before either)
export function iconFrame(k) {
  const f = 'relic_' + k;
  for (const a of ['relics', 'phobos', 'props']) if (ART.atlases[a] && ART.atlases[a].frames[f]) return [a, f];
  return null;
}
// where it is found: the area that gives it, or the room it lies in
const whereCache = new Map();
export function whereFound(k, save) {
  if (save && save.where && save.where[k]) return save.where[k];
  if (whereCache.has(k)) return whereCache.get(k);
  let w = null; const A = Object.values(AREA).find((a) => a.gives === k); if (A) w = A.name;
  if (!w) for (const r of Object.values(ROOMS)) if (r.ents && r.ents.some((e) => e.type === 'relic' && e.abil === k)) { w = (r.area && AREA[r.area] && AREA[r.area].name) || r.name || null; break; }
  whereCache.set(k, w); return w;
}
// the journey's order: the city's keys first (he meets the city first), then the castle's relics as its areas come
const orderOf = (k) => { if (k === 'raven') return 100; const A = Object.values(AREA).find((a) => a.gives === k); return A ? A.order : 999; };
let ALL = null;
export const allKept = () => (ALL = ALL || Object.keys(ABILITIES).filter((k) => !NOT_KEPT.has(k) && !MECH[k]).sort((a, b) => orderOf(a) - orderOf(b)));
export const keptBy = (save) => allKept().filter((k) => save.abil[k]);

// The story of Vesperwrithe, in one place: how far along the journey is (storyStage), the stones he may stop and read
// (PLAQUES), what the lords say as they wake and turn (BOSS_LINES), what Master Aldric Pell says in his reading room
// (PELL), what Bellmourn says as the tale moves on (STAGE_LINES), and the book's Codex (CODEX_ENTRIES), with the
// helpers that write it into the save. Everything is in the game's capitals (src/font.js `sentence` sets it as prose).
//
// The realm is Eldravayne, under a long midnight. Velscour was a healer the sick walked days to reach. He and his
// betrothed, Lisandra, sat nine nights by a dying girl, and she died at dawn. He would not let death take anyone again:
// he drew the world's magic into himself to hold it off, and made the dead get up. He calls it mercy.
// THE V AND T RULE: nothing of Tessariel's (her name, her blue and gold, her flame, her oaths) is seen or said on
// Velscour's ground, the City State of Phobos and the castle. Her name is spoken in Bellmourn and nowhere east of it;
// those who keep faith inside Phobos and the castle hide as plain folk. tools/test_lore.mjs holds every string to it.
import { G, linger } from './state.js';
import { alternate } from './bosses/selection.js';   // the other cycle of lords (?lords=vespers) has its own: they say nothing of these

// ---- how far the tale has gone: 0 Bellmourn and the woods, 1 the Barbican's chains run out, 2 the city stirs (the
// Wharf drained, or three of its lords down), 3 the castle's lower and middle wards, 4 the high wards and the way to the
// Throne Spire, 5 Velscour is dead
export const CITY = ['barbican', 'chainmarket', 'cinder', 'rookeries', 'barracks', 'boneyards', 'wharf', 'tanners', 'magesrise', 'dukesrow', 'approach'];
export const LOWER = ['cloister', 'undercroft', 'chapel', 'stacks', 'lab', 'aqueduct', 'ossuary', 'armoury', 'conservatory', 'menagerie', 'mirrors', 'foundry', 'clock'];
export const HIGH = ['observatory', 'ramparts', 'oubliette', 'keep'];
export function storyStage(s) {
  if (!s) return 0;
  const b = s.bosses || {}, a = s.abil || {}, down = (l) => l.filter((k) => b[k]).length;
  if (s.crown || s.cleared || b.spire) return 5;
  if (down(HIGH) || a.keepboss) return 4;
  if (down(LOWER) || b.road || b.hall) return 3;
  if (a.ph_sluice || down(CITY) >= 3) return 2;
  if (a.ph_winch || b.barbican) return 1;
  return 0;
}
// where each tier is told (for the tests): the places that are Velscour's ground
export const HIS_GROUND = new Set([...CITY, 'phobos_gate', ...LOWER, ...HIGH, 'spire', 'road', 'hall', 'library']);
// what may not be said there
export const FORBIDDEN = /TESSARIEL|EMBER THAT FALLS|SACRED FLAME|BLUE AND GOLD|BLUE-AND-GOLD|GOLD AND BLUE/;

// ---- the stones he may read: a low stone in the room, a word over it when he presses up by it. { id, room, x, y (the
// tile it stands on: y is the floor's row), name (for the Codex), text }. Places are checked by tools/test_lore.mjs and
// found with tools/lore_spots.mjs (clear of doors, fonts, rings, candles and the leaves of doors).
export const PLAQUES = [
  // Bellmourn and the Gallowswood
  { id: 'bm_bell', room: 'bellmourn_cathedral', x: 13, y: 48, name: 'The Bell of Bellmourn', text: 'THE BELL OF BELLMOURN WAS CAST FOR WEDDINGS. NOBODY HAS PULLED ITS ROPE IN A LIFETIME, AND THE ROPE HAS ROTTED THROUGH. IT TOLLS ITSELF AT MIDNIGHT ALL THE SAME.' },
  { id: 'bm_flame', room: 'bellmourn_cathedral', x: 22, y: 48, name: 'The Pew', text: 'CUT IN AN OLD PEW: TESSARIEL, EMBER THAT FALLS, KEEP THE FLAME WHERE THE NIGHT IS LONGEST. IN BELLMOURN THEY STILL SAY HER NAME. NOWHERE EAST OF IT.' },
  { id: 'bm_slate', room: 'bellmourn_lodge', x: 32, y: 23, name: "Bram's Slate", text: "BRAM KETTLE'S SLATE: A CHALK MARK FOR EVERY STRANGER WHO STAYED A NIGHT. FORTY ROOFS, ONE WELL, AND NOT ONE STRANGER CAME BACK. YOUR MARK IS FRESH." },
  { id: 'bm_ruts', room: 'bellmourn_gate', x: 27, y: 23, name: 'The Carters\' Ruts', text: 'CART RUTS RUN EAST INTO THE TREES AND STOP. NO CARTER HAS COME BACK UP THE LONG ROAD SINCE THE MIDNIGHT FELL. THE LAST WHEEL LIES IN THE DITCH.' },
  { id: 'wd_font', room: 'woods_rest', x: 27, y: 22, name: 'The Blood-Glass', text: 'CUT IN THE HEARTFONT\'S BLOOD-GLASS: WHAT RESTS YOU HERE WAS DRAWN OUT OF THE WORLD, AS HIS WAS. TAKE IT, AND OWE IT BACK.' },
  // the City State of Phobos
  { id: 'ph_toll', room: 'barbican_f', x: 32, y: 23, name: 'The Toll Board', text: 'A TOLL BOARD BY THE WINCH HOUSE: INTO PHOBOS, ONE COPPER. OUT OF PHOBOS, NO PRICE IS GIVEN.' },
  { id: 'ph_tariff', room: 'chainmarket_h', x: 21, y: 23, name: "The Duke's Tariff", text: "THE CHAIN DUKE'S TARIFF: ALL TRADE IN THE CITY PAYS ITS TITHE TO THE CASTLE. A DEBT UNPAID IS PAID IN LINKS, AND THE LINKS ARE WORN." },
  { id: 'ph_copper', room: 'cinder_l', x: 9, y: 23, name: 'The Pennyless Ledger', text: 'UNDER A LOOSE HEARTHSTONE, A LEDGER OF NAMES, A BITTEN COPPER PRESSED BY EACH: HIDDEN, FED, MOVED ON. THE PENNYLESS ARE STILL WRITING IT.' },
  { id: 'ph_order', room: 'barracks_h', x: 9, y: 23, name: "Varkoth's Order", text: "GENERAL VARKOTH'S STANDING ORDER: THE CURFEW IS THE LORD'S MERCY. ANY FOUND ABROAD AFTER THE BELL ARE TO BE GIVEN TO IT." },
  { id: 'ph_ash', room: 'boneyards_i', x: 9, y: 23, name: 'Chalk on a Charnel Door', text: 'CHALKED INSIDE A CHARNEL DOOR: THE ASHWARDENS BURN WHAT THEY CAN. ASH DOES NOT GET UP. LEAVE YOUR DEAD BY THE GREEN LAMP.' },
  { id: 'ph_harbour', room: 'wharf_g', x: 9, y: 23, name: 'The Harbour Book', text: 'THE HARBOUR BOOK, ITS LAST PAGE WATER-STAINED: NO SHIP IN TWO HUNDRED YEARS. THE TIDE STILL COMES IN, AND BRINGS THE DROWNED BACK WITH IT.' },
  { id: 'ph_green', room: 'tanners_g', x: 9, y: 23, name: 'Under the Green Seal', text: 'PINNED UNDER A DYE VAT\'S LID, A GREEN SEAL: THE QUIET WATCH SEES. SAY NOTHING. WALK AS IF YOU BELONG TO HIM AND NOBODY WILL STOP YOU.' },
  { id: 'ph_wells', room: 'magesrise_h', x: 9, y: 23, name: "The Wardwright's Measure", text: 'A WARDWRIGHT\'S LEDGER: SO MANY MEASURES OF MAGIC A NIGHT DRAWN FROM THE CITY\'S WELLS AND SENT UP TO THE CASTLE. THE WELLS RUN LOWER EVERY YEAR.' },
  { id: 'ph_daybook', room: 'gardens_b', x: 33, y: 23, name: 'The Gardener\'s Daybook', text: 'THE GARDENER\'S DAYBOOK. MONDAY: WATERED. TUESDAY: WATERED. WEDNESDAY: A DUKE FELL OFF THE CLOVER. THURSDAY: WATERED.' },
  { id: 'ph_silver', room: 'mines_5', x: 108, y: 48, name: 'The Overman\'s Slate', text: 'A SLATE HUNG AT THE STOPE: SILVER RAISED THIS YEAR, ALL OF IT. SENT TO THE CASTLE FOR LOOKING GLASSES, ALL OF IT. SENT BACK TO US, ONE LOOKING GLASS. WE HAVE HUNG IT WHERE THE ROOF IS WORST, SO THAT IT CAN SEE WHAT IT COST.' },
  { id: 'ph_fairbill', room: 'carnival_2', x: 36, y: 48, name: 'The Last Night\'s Bill', text: 'PASTED UP CROOKED: TONIGHT, THE LAST NIGHT. HIS LORDSHIP OF THE CASTLE WILL TRY OUR STRONGMAN\'S MACHINE. UNDER IT, IN CHALK: THE BELL DID NOT RING. HE HAS TAKEN IT BADLY. UNDER THAT: NOBODY HAS RUNG CLOSING TIME, SO WE ARE OPEN YET.' },
  { id: 'iv_rules', room: 'inverted_3', x: 62, y: 48, name: 'The Rules of the House', text: 'PAINTED ON THE FLOOR, WHICH IS HIS CEILING: GUESTS WILL KINDLY CHAIN WHATEVER THEY SIT ON. THE GLASS IS NOT TO BE TOUCHED. IT HAS BEEN TOUCHED TWICE, AND WE ARE STILL FINDING SPOONS.' },
  { id: 'ph_tidebook', room: 'sunken_4', x: 56, y: 23, name: 'The Keeper\'s Order', text: 'AN ORDER UNDER GLASS IN THE SLUICE HOUSE: SHUT THE RIVER GATES AT MIDNIGHT. THE LOW QUARTER HAS BEEN EMPTIED. BELOW IT, IN THE KEEPER\'S OWN HAND: IT HAD NOT.' },
  { id: 'ph_dinner', room: 'dukesrow_j', x: 9, y: 23, name: 'A Dinner Card', text: 'A CARD FROM THE GREAT HOUSES: THE DUKES DINE AT THE CASTLE AT MIDNIGHT. GUESTS ARE ASKED NOT TO REMARK ON WHAT IS SERVED.' },
  { id: 'ph_mile', room: 'approach_g', x: 30, y: 23, name: 'The Last Milestone', text: 'THE LAST MILESTONE: CASTLE VELSCOUR, ONE MILE. UNDER IT SOMEBODY HAS SCRATCHED: NO FURTHER. PLEASE.' },
  // Castle Velscour
  { id: 'cv_healer', room: 'cloister_ak', x: 9, y: 23, name: 'A Novice\'s Carving', text: 'CARVED BY A NOVICE IN THE COLONNADE: THE LORD WAS A HEALER ONCE. THE SICK WALKED DAYS TO HIS DOOR. SOMEBODY HAS SCORED A LINE THROUGH ONCE.' },
  { id: 'cv_nine', room: 'chapel_ax', x: 9, y: 23, name: 'The Altar Cloth', text: 'AN ALTAR CLOTH STITCHED WITH NINE CANDLES, THE LAST UNLIT. NINE NIGHTS HE AND LISANDRA SAT BY A DYING GIRL. SHE DIED AT DAWN.' },
  { id: 'cv_unread', room: 'stacks_2a', x: 9, y: 23, name: 'A Catalogue Card', text: 'A CATALOGUE CARD IN A FINE OLD HAND: EVERY BOOK IN THIS CASTLE IS HIS. HE HAS NOT OPENED ONE IN TWO HUNDRED YEARS. A. P.' },
  { id: 'cv_tally', room: 'lab_ba', x: 9, y: 23, name: "The Alchemists' Tally", text: 'A TALLY OF MAGIC DRAWN FROM THE WELLS OF ELDRAVAYNE, YEAR ON YEAR. EVERY COLUMN ENDS THE SAME: ENOUGH FOR ONE MORE NIGHT.' },
  { id: 'cv_bones', room: 'ossuary_bn', x: 9, y: 23, name: 'The Ossuary Rule', text: 'NOBODY IN THIS CASTLE IS ALLOWED TO STAY DEAD. THE OSSUARY KEEPS THE PIECES THAT TRIED. THE SHELVES RAN OUT A CENTURY AGO.' },
  { id: 'cv_hooks', room: 'armoury_bt', x: 9, y: 23, name: 'The Key Board', text: "A QUARTERMASTER'S BOARD OF NINETY-FOUR HOOKS, EVERY ONE EMPTY. CHALKED UNDER IT: TALLIS HAS THEM. ASK IN THE LIBRARY." },
  { id: 'cv_roses', room: 'conservatory_by', x: 9, y: 23, name: "A Gardener's Note", text: "A GARDENER'S NOTE: NOTHING IN HERE WILTS. IT IS NOT ALLOWED TO. THE ROSES HAVE BLOOMED FOR TWO HUNDRED YEARS AND SMELL OF NOTHING." },
  { id: 'cv_glass', room: 'mirrors_cd', x: 9, y: 23, name: 'Scratched in a Frame', text: 'SCRATCHED IN A FRAME: IN THE OLDEST GLASS YOU CAN SEE THE BREACH BEHIND THE SKY, AND SOMETHING VERY LARGE GOING ROUND IT.' },
  { id: 'cv_breach', room: 'observatory_cw', x: 9, y: 23, name: 'The Red Chart', text: 'A STAR CHART INKED OVER IN RED: THE ETERNAL BREACH, AND FOUR CIRCLING THE MAW. THYRRAXIS. KALDURRA. MORVEKH. NIHVAROTH. EVERY YEAR, CLOSER.' },
  { id: 'cv_titles', room: 'keep_di', x: 9, y: 23, name: 'The Roll of Titles', text: "THE HERALDS' ROLL OF HIS TITLES RUNS TO NINE PAGES. HEALER IS NOT AMONG THEM. ON THE LAST PAGE, IN HIS OWN HAND: MERCY." },
  { id: 'cv_letter', room: 'spire_dp', x: 9, y: 23, name: 'A Letter Never Sent', text: 'A LETTER NEVER SENT: LISANDRA, NOT ONE MORE HAS GONE INTO THE DARK. NOT ONE. IS THAT NOT MERCY? IT IS NOT SIGNED.' },
  // Pell's Reading Room: the household's things
  { id: 'pl_wynn', room: 'library', x: 23, y: 20, name: "Wynn's Map", text: "WYNN PELL'S MAP OF THE CASTLE: EVERY WING IN A NEAT HAND, THE HIGH WARDS STILL BLANK. PENCILLED AT THE TOP: ASK THE WALKER WHAT IS UP THERE." },
  { id: 'pl_ondine', room: 'library', x: 30, y: 20, name: "Ondine's Hymnal", text: "ONDINE'S HYMNAL, TIED SHUT. SHE SANG IN THE SANCTUARY UNTIL SHE SAW WHAT WAS SERVED IN THE GREAT HALL. SHE HAS NOT SUNG SINCE." },
  { id: 'pl_tallis', room: 'library', x: 46, y: 20, name: 'Ninety-Four Keys', text: 'A RING OF NINETY-FOUR KEYS, EACH TAGGED IN A QUARTERMASTER\'S HAND. JORY TALLIS KEPT THE ARMOURY ONCE. HE KEEPS ITS KEYS STILL, IN CASE.' },
  { id: 'pl_pip', room: 'library', x: 55, y: 20, name: "Pip's Horn", text: "PIP CARROW'S HORN, DENTED AND POLISHED. A NOTE TIED ON: ONE BLAST IF THEY COME. TWO IF IT IS THE WALKER. NO BLASTS YET." },
];
export const plaquesIn = (room) => PLAQUES.filter((q) => q.room === room);

// ---- the lords: a line as each wakes, and one as it turns (its first change of phase). Velscour has his own three:
// on his dais, as he is Unbound, and as he falls on his own blade (src/bosses/spire.js). The Capstan Bull says nothing.
export const BOSS_LINES = {
  procession_17: { wake: 'WE WERE BURIED IN ONE GRAVE.', phase: 'RUN FREE, OLD FRIEND.', fall: 'I CAN HEAR HIM IN THE GRASS.' },
  procession_18: { wake: 'COME IN. THERE IS ROOM IN THE NAVE.', phase: 'WHO BROKE THE GREAT WINDOW?', fall: 'LET THE BELL LIE STILL.' },
  procession_19: { wake: 'MAKE WAY FOR THE LATE KING.', phase: 'HE WOULD WALK THE LAST MILE.', fall: 'SIX BEARERS. SEVEN GRAVES.' },
  procession_20: { wake: 'A KING IS SUCH A BRIEF THING.', phase: 'LET ME TRY YOUR MEASURE.', fall: 'WHO WILL SIT HERE NOW?' },
  procession_37: { wake: 'I WAS PROMISED THE CITY.', phase: 'I WILL TAKE IT STONE BY STONE.', fall: 'SEND MY RING BACK.' },
  procession_38: { wake: 'I HEARD THE BELLS UNDER THE RIVER.', phase: 'SOMETHING DOWN THERE ANSWERED.', fall: 'THE ROPE WAS TOO SHORT.' },
  procession_39: { wake: 'A FOOTSTEP. AFTER ALL THESE YEARS.', ph: { 2: 'I REMEMBER THE SUN.', 3: 'COME CLOSER. LET ME SEE YOU.' }, fall: 'WALK ON, LITTLE ONE.' },
  procession_40: { wake: 'ONE MORE PERFORMANCE, YOUR MAJESTY.', ph: { 2: 'OH, THAT WAS ONLY THE KING.', 3: 'YOUR TURN TO BOW.' }, fall: 'LEAVE A LIGHT ON FOR ME.' },
  caldris: { wake: 'I SWORE THIS BRIDGE WOULD NEVER FALL.', phase: 'MY SECOND VOW WAS TO DIE HERE.', fall: 'THE BRIDGE STANDS.' },
  road: { wake: 'ANOTHER ONE FOR THE CHURCHYARD. THEY ALL COME BACK UP, IN THE END.' },
  hall: { wake: 'THE GREAT DOOR IS SHUT BEHIND YOU. HE DOES NOT RECEIVE.' },
  chainmarket: { wake: 'EVERY LINK IN THIS CITY IS OWED TO THE CASTLE. YOU ARE IN ARREARS.', phase: 'THEN I WILL COLLECT IN PERSON.' },
  cinder: { wake: 'THE PENNYLESS HIDE IN MY SMOKE. I WILL MAKE CANDLES OF THEM.', phase: 'BURN WITH ME, THEN. THE WAX REMEMBERS.' },
  rookeries: { wake: 'THE ROOFS ARE MINE. THE SICK ARE MINE. YOU ARE NEXT.', phase: 'MY WINGS ARE ROTTEN. SO WILL YOU BE.' },
  wharf: { wake: 'THE TIDE BRINGS THEM ALL BACK. IT WILL BRING YOU.', phase: 'DOWN INTO THE MUD WITH ME.' },
  tanners: { wake: 'EVERY LAMP ON THE STEPS IS MY EYE. I SAW YOU COME DOWN.', phase: 'DARK, THEN. I KNOW THESE STEPS BLIND.' },
  boneyards: { wake: 'THE ASHWARDENS BURN WHAT IS HIS. I KEEP WHAT IS LEFT.', phase: 'RISE, ALL OF YOU. THE WARDEN CALLS THE ROW.' },
  barracks: { wake: "CURFEW, STRANGER. THE LORD'S MERCY IS NOT FOR THOSE OUT AFTER THE BELL.", phase: 'SOUND THE ALARM. ALL OF IT.' },
  magesrise: { wake: "THE WARDS HOLD THE CITY'S MAGIC FOR HIM. THEY WILL HOLD YOU.", phase: 'THE GLASS IS CRACKED. SO BE IT. I WILL SPEND ALL OF IT.' },
  dukesrow: { wake: 'HIS GRACE IS NOT TO BE DISTURBED. YOU WILL BE MADE TO WAIT.', phase: 'GOLD FIRST, MANNERS AFTER. YOU HAVE NEITHER.' },
  approach: { wake: 'NOBODY PASSES TO THE CASTLE. NOBODY EVER HAS.', phase: 'THEN I HOLD THE GATE WITH WHAT IS LEFT OF ME.' },
  cloister: { wake: 'STILL. THE CLOISTER IS KEPT STILL.', phase: 'THE MARBLE CRACKS. THE WARDEN DOES NOT.' },
  undercroft: { wake: 'MEAT FOR THE GREAT HALL. FRESH IS RARE.', phase: 'HOLD STILL. THE CLEAVER IS HUNGRY.' },
  chapel: { wake: 'WE PRAY TO HIM NOW. HE ANSWERS.', phase: 'KNEEL. EVERY ONE OF YOU KNEELS IN THE END.' },
  stacks: { wake: 'SOMEBODY IN THESE STACKS STILL READS. I WILL FIND HIM AFTER YOU.', phase: 'I WILL FILE YOU UNDER THE DEAD.' },
  lab: { wake: 'WE ARE MADE. WE DO NOT DIE. HE PROMISED.', phase: 'MORE OF US. ALWAYS MORE.', fall: 'WE ARE OUT. NOBODY EVER SAID THERE WAS AN OUT.' },
  aqueduct: { wake: 'THE WATER RISES, AND SOMETHING RISES WITH IT.', phase: 'IT HEAVES UP OUT OF THE SLUICE.' },
  ossuary: { wake: 'THE BONES OF THE OSSUARY STAND UP TOGETHER.', phase: 'IT STANDS, AND EVERY SKULL IN THE HEAP OPENS ITS EYES.' },
  armoury: { wake: 'TWO KEYS TO EVERY RACK. WE HOLD BOTH.', phase: 'BROTHER. TOGETHER, NOW.' },
  conservatory: { wake: 'NOTHING WILTS IN MY GARDEN. I WOULD NOT HEAR OF IT.', phase: 'THEN BE COMPOST.' },
  menagerie: { wake: 'ALL ITS HEADS TURN AT ONCE.', phase: 'IT SHRIEKS WITH EVERY THROAT.' },
  mirrors: { wake: 'YOU CAME A LONG WAY TO LOOK AT ME.', phase: 'WHICH OF US IS THE GLASS?' },
  foundry: { wake: 'THE CASTLE\'S FIRES BURN ON STOLEN MAGIC. FEED THEM.', phase: 'HOTTER!' },
  clock: { wake: 'EVERY MINUTE IN THE CASTLE IS HIS. YOURS ARE COUNTED.', phase: 'THE HOUR STRIKES.' },
  observatory: { wake: 'I HAVE SEEN WHAT CIRCLES THE BREACH. YOU ARE NOTHING TO IT.', phase: 'THE STARS ARE GOING OUT. LET THEM.' },
  ramparts: { wake: 'THE WYVERN TAKES THE WIND.', phase: 'IT CLIMBS INTO THE STORM.' },
  oubliette: { wake: 'EVERY CELL IS FULL. I WILL MAKE ROOM.', phase: 'DOWN YOU GO. NOBODY COMES UP.' },
  keep: { wake: 'HEAR YE: THE LORD RECEIVES NO ONE.', phase: 'THE SECOND HERALD SPEAKS FOR THE FIRST.' },
  spire: {   // (scene: what he says is said in his own scenes, src/throne.js; these are the tale's record of it)
    scene: true,
    wake: 'TWO HUNDRED YEARS, AND NOT ONE MORE HAS DIED. YOU HAVE COME TO UNDO MY MERCY?',
    ph: { 1: 'I SAT NINE NIGHTS BY HER. THE DAWN TOOK HER ANYWAY. IT WILL TAKE NO ONE ELSE.' },
    fall: 'LISANDRA... I KEPT THEM ALL. WAS THAT NOT MERCY?',
  },
};
// a lord says it: a slip hung over him (src/ui.js drawCaption puts it out of the way of a fight). It never stops play.
export function sayBoss(g, text, dur = 230, at = null) {
  if (!text) return;
  const p = g.player, x = at ? at.x : p ? p.x : 0, y = at ? at.y : p ? p.y : 0;
  g.msg = { text, t: 0, x, y, life: linger(text.length, dur), lord: true };
}
// called every tick a lord thinks (src/foes.js): his line on waking and on his first turn, each once a journey
export function bossSays(e) {
  const area = e.area, L = BOSS_LINES[area], s = G.save; if (!L || L.scene || area === 'barbican' || !s || alternate) return;
  const seen = (s.loreSeen = s.loreSeen || {}), at = { x: e.x, y: e.y - Math.min(60, (e.h || 60) - 40) };
  if (e.lore0 === undefined) e.lore0 = e.ph;
  const awake = !e.asleep && e.st !== 'wait' && e.st !== 'throne' && e.st !== 'seat' && e.st !== 'remains';
  { const N = G.night && G.night.line(area), k = 'night' + (G.night ? G.night.n : 0) + '_' + area; if (awake && N && !e.loreWake) { e.loreWake = true; if (!seen[k]) { seen[k] = 1; sayBoss(G, N, 230, at); } return; } }   // (he has met him before: src/night.js)
  if (awake && L.wake && !e.loreWake) { e.loreWake = true; if (!seen['boss_' + area]) { seen['boss_' + area] = 1; sayBoss(G, L.wake, 230, at); } return; }
  if (e.ph !== e.lore0 && e.ph !== undefined) {
    const line = L.ph ? L.ph[e.ph] : e.lorePh ? null : L.phase, k = 'boss_' + area + '_' + e.ph; e.lorePh = true;
    if (line && !seen[k]) { seen[k] = 1; sayBoss(G, line, 230, at); }
  }
}
// his last words, as he falls (src/bosses/spire.js die, by F.sayBoss)
export function bossFalls(e) { const L = BOSS_LINES[e.area]; if (!alternate && L && L.fall) sayBoss(G, L.fall, 260, { x: e.x, y: e.y - 40 }); }

// ---- Master Aldric Pell, librarian of the Long Library these forty years, and his household hidden in the stacks.
// He greets Lord Straker once a visit; then, while he stays, the lines of the tale so far, then the rest. Never a word
// of Tessariel: this is Velscour's house.
export const PELL = {
  hello: ['A READER? NO. A WALKER. COME IN, AND MIND THE STACKS. I AM ALDRIC PELL.', 'BACK AGAIN. SIT, IF YOU LIKE. NOBODY COMES IN HERE BUT US.'],
  lines: [
    'HE OWNS EVERY BOOK IN THIS CASTLE. HE SAYS HE HAS READ THEM ALL. I HAVE READ THEM ALL.',
    'FORTY YEARS I HAVE KEPT THIS LIBRARY. HE HAS BORROWED ONE BOOK. IT IS STILL OUT.',
    'MY HOUSEHOLD HIDES IN THE STACKS. WYNN DRAWS THE MAPS. DO NOT STEP ON THEM.',
    'ONDINE SANG IN THE SANCTUARY ONCE. DO NOT ASK HER ABOUT THE GREAT HALL.',
    'TALLIS STILL HOLDS NINETY-FOUR ARMOURY KEYS. HE SAYS THEY GET HEAVIER EVERY YEAR.',
    'PIP KEEPS A HORN BY THE DOOR. ONE BLAST IF THEY COME. HE HAS NEVER HAD TO BLOW IT.',
    'MY NEPHEW JORY WALKS THE WALL IN BELLMOURN. TELL HIM THE OLD MAN STILL MENDS BOOKS.',
    'THE LAST ARCHIVIST HUNTS THE STACKS FOR ANYONE WHO STILL READS. WE READ VERY QUIETLY.',
  ],
  stage: {
    3: ['THE ARMOURY RACKS ARE FULLER THAN HE KNOWS. TALLIS COULD SAY WHICH, IF HE TRUSTED YOU.',
      'ABOVE THE MIDDLE WARDS ARE THE HIGH ONES, THE KEEP, AND OVER THEM ALL THE THRONE SPIRE.',
      'THE OBSERVATORY HAS CHARTS OF THE SKY BEHIND THE SKY. READ THEM IF YOU CAN STAND TO.'],
    4: ['YOU HAVE BEEN IN THE HIGH WARDS. YOU HOLD YOUR BREATH LIKE A MAN STILL CLIMBING.',
      'WHEN YOU REACH HIM HE WILL CALL IT MERCY. IT WAS MERCY ONCE. NINE NIGHTS OF IT.',
      'HE KEEPS HIS SWORD ON THE DAIS. IT IS BLACK GLASS, THE SAME AS EVERYTHING HE MAKES.'],
    5: ['THE LEDGER IS CLOSED. I WROTE THE LAST LINE MYSELF: THE LORD OF THIS HOUSE, DEAD BY DAWN.',
      'I MAY GO HOME TO BELLMOURN. JORY WILL HAVE GROWN. I HAVE MISSED ALL OF IT.',
      'PIP BLEW HIS HORN THIS MORNING. TWICE. HE SAYS IT WAS FOR YOU.',
      'THERE IS A CASTLE IN THE WATER UNDER THE AQUEDUCT. IT IS OURS. BUT ITS LAMPS ARE LIT.'],
  },
};

// ---- what Bellmourn says as the tale goes on: STAGE_LINES[who][tier], the lines of the highest tier he has reached
// (0, 1 for the city breached, 3 for the castle, 5 for the dawn), said before anything else they have to say, each
// once a journey. KIN lines come when something has happened (Jory, once his uncle has been found).
export const STAGE_LINES = {
  bram: {
    0: ['I CHALK EVERY STRANGER ON MY SLATE. I RUB THEM OUT WHEN THEY DON\'T COME BACK.', 'NOBODY RINGS THAT BELL. IT RINGS ITSELF AT MIDNIGHT, AND I COUNT THE STROKES.'],
    1: ['A CARTER CAME UP FROM PHOBOS. SAYS THE BARBICAN CHAINS ARE OUT. I CHALKED HIM TWICE.', 'THEY SAY THE WHARF IS DRAINING. I\'LL BELIEVE IT WHEN THE FISH COME UP THE ROAD.'],
    3: ['YOU\'RE STILL ON MY SLATE. I HAVEN\'T HAD TO RUB OUT A STRANGER IN A MONTH.'],
    5: ['THE BELL DIDN\'T RING LAST NIGHT. I SAT UP TILL DAWN COUNTING NOTHING.', 'NOTHING LEFT TO COUNT. I MIGHT TAKE THE SLATE DOWN. I MIGHT NOT.'],
  },
  silas: {
    0: ['NINE IN MY SHED, MY LORD. UNBURIED. THEY WON\'T LIE STILL LONG ENOUGH TO BURY.', 'I MEASURED YOU WHEN YOU CAME IN. FORGIVE ME. THE TRADE GETS INTO THE EYE.'],
    1: ['THEY SAY THE ASHWARDENS IN PHOBOS BURN THEIR DEAD SO THEY STAY DOWN. PRACTICAL PEOPLE.'],
    3: ['TWO OF MY NINE LAY STILL THIS WEEK. I DUG ALL NIGHT. YOUR DOING, I THINK.'],
    5: ['THE GROUND IS QUIET, MY LORD. ALL NINE BURIED BY NOON. I HAVE NOTHING TO DO AT ALL.'],
  },
  jory: {
    0: ['MY UNCLE ALDRIC KEPT THE LIBRARY IN THAT CASTLE. FORTY YEARS. NO WORD IN TEN.', 'IF YOU SEE AN OLD MAN WITH INK ON HIS CUFFS IN THERE, SAY JORY STILL WALKS THE WALL.'],
    1: ['THE CHAINS ARE OUT IN THE BARBICAN? THEN THE ROAD TO THE CASTLE IS OPEN. TO HIM.'],
    3: ['IS IT TRUE THE LIBRARY STILL STANDS? DON\'T TELL ME IF IT ISN\'T.'],
    5: ['NO BELL. I WALKED THE WALL TILL SUNRISE AND THERE WAS A SUNRISE. NOBODY SAID IT WAS PINK.'],
  },
  malakor: {
    0: ['PHOBOS. ELEVEN WARDS, ELEVEN LORDS, ONE MASTER. WALK AS IF YOU BELONG TO HIM.', 'THE PENNYLESS PAID ME IN BITTEN COPPER. KEEP ONE, IF YOU ARE GIVEN ONE.'],
    1: ['THE QUIET WATCH WEARS GREEN WHERE NOBODY LOOKS. IF THEY LET YOU PASS, DON\'T THANK THEM.'],
    3: ['YOU SMELL OF THE CASTLE. STOLEN MAGIC CLINGS. IT WANTS TO GO HOME.'],
    5: ['ASH DRIFTS EAST NOW, NOT WEST. I HAVE NOT SEEN THAT IN ALL MY WANDERING.'],
  },
  lily: {
    0: ['WE STILL WHISPER TESSARIEL\'S NAME HERE. EAST OF THE WOODS, KEEP IT BEHIND YOUR TEETH.'],
    3: ['YOU CARRY STOLEN MAGIC OUT OF THAT CASTLE LIKE WATER IN CUPPED HANDS. IT LEAKS HOME.'],
    5: ['THE WELLS ARE FILLING. I CAN HEAR THE MAGIC COMING HOME, LIKE RAIN ON A ROOF.'],
  },
  garrick: {
    1: ['THE BARBICAN\'S OPEN? THEN SOMEBODY WILL WANT A SWORD THAT CAN TAKE A CHAIN. I HAVE ONE.'],
    3: ['THAT STEEL CAME OFF VELSCOUR\'S OWN RACKS. IT HUMS. I DON\'T LIKE STEEL THAT HUMS.'],
    5: ['NOTHING LEFT TO SHARPEN FOR. I MIGHT MAKE A PLOUGHSHARE. I MIGHT HATE IT.', 'A FELLOW NAMED GRIBB DOES MY WINDOWS NOW. I HAVE NO WINDOWS. HE IS VERY KEEN.'],
  },
  jamie: {
    3: ['IF THERE IS A CATALOGUE IN THAT LIBRARY, BRING IT. I HAVE ALWAYS WANTED TO SEE HIS SYSTEM.'],
    5: ['A NEW CATALOGUE. FIRST ENTRY: ONE DAWN, OBSERVED. CONDITION: EXCELLENT.'],
  },
  wren: {
    1: ['THE WHARF DRAINED? GOOD. MY SALTS COME UP THAT RIVER, WHEN ANYTHING COMES AT ALL.'],
    5: ['STAIRS THE CAT IS ASLEEP IN THE CAULDRON. IT ISN\'T LIT. I CHECKED. TWICE.', 'DAWN! MY GRANDMOTHER LEFT A BREW THAT ONLY TAKES IN SUNLIGHT. TODAY I OPEN IT.'],
  },
  fortunato: {
    1: ['ODDS ON THE BARBICAN STAYING OPEN? FIVE TO ONE. NOBODY WILL TAKE IT.'],
    5: ['I BET A WHOLE PURSE THE BELL WOULD RING. THE FIRST WAGER I HAVE BEEN GLAD TO LOSE.'],
  },
  zafir: {
    1: ['A STONE CAME UP FROM PHOBOS. IN THE LAMP IT SHOWS A BITTEN COPPER. CURIOUS.'],
    5: ['SEE HOW THE STONES TAKE THE SUN? SO THIS IS WHAT THEY WERE FOR.'],
  },
  stevie: { 5: ['I MENDED YOUR COAT. ELEVEN HOLES. I LEFT ONE, SO YOU\'D HAVE TO COME BACK.', 'I LIFT THE ANVIL AT FIVE. THE WALL AT SIX? BRING THE BIG LOAF.', 'NOTHING TO KNOCK ON THE ARMOUR FOR NOW. I KNOCK ON IT ANYWAY. FOR LUCK.'] },
  homunculus: { 5: ['THE LIGHT RETURNS, AS I ALWAYS SAID IT WOULD. I SAID IT LOUDLY.'] },
  dusty: { 5: ['IT\'S MORNING! A REAL ONE! HE SAYS I STILL HAVE TO SWEEP.'] },
};
export const KIN = {
  jory: { met_pell: ['YOU MET HIM? UNCLE ALDRIC? HE\'S ALIVE. AND STILL MENDING BOOKS. OF COURSE HE IS.', 'HE SAID HE\'D COME HOME WHEN THE LAST BOOK WAS MENDED. THERE IS NO LAST BOOK.'] },
};
const tierOf = (tbl, st) => { let best = null; for (const k of Object.keys(tbl)) if (+k <= st && (best === null || +k > best)) best = +k; return best; };
// the lines someone has yet to say at this point in the tale (each one once a journey): [key, line]
export function storyLines(who, s) {
  const out = [], seen = (s && s.loreSeen) || {}, st = storyStage(s), T = STAGE_LINES[who], K = KIN[who];
  if (K) for (const [flag, ls] of Object.entries(K)) if (seen[flag]) ls.forEach((l, i) => out.push([who + '.' + flag + '.' + i, l]));
  if (T) { const t = tierOf(T, st); if (t !== null) T[t].forEach((l, i) => out.push([who + '.' + t + '.' + i, l])); }
  return out.filter(([k]) => !seen[k]);
}
// the next one to say, marked said (or null)
export function nextStoryLine(who) {
  const s = G.save; if (!s) return null; const l = storyLines(who, s)[0]; if (!l) return null;
  (s.loreSeen = s.loreSeen || {})[l[0]] = 1; return l[1];
}
// what Master Pell says next: his tier's lines first (once a journey), then his own, round and round
let pellDeck = [];
export function pellLine() {
  const s = G.save, seen = (s && (s.loreSeen = s.loreSeen || {})) || {}, st = storyStage(s), t = tierOf(PELL.stage, st);
  if (t !== null) { const i = PELL.stage[t].findIndex((_, j) => !seen['pell.' + t + '.' + j]); if (i >= 0) { seen['pell.' + t + '.' + i] = 1; return PELL.stage[t][i]; } }
  if (!pellDeck.length) { pellDeck = PELL.lines.slice(); for (let i = pellDeck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pellDeck[i], pellDeck[j]] = [pellDeck[j], pellDeck[i]]; } }
  return pellDeck.pop();
}

// ---- the Codex: what the book keeps of the tale. Five lists on the save (codex: { plaques, wakes, portents, letters,
// bosses }), each of ids; relics are read from the save's own flags.
export const WAKE = {
  jawjack: { name: 'Jawjack', where: 'THE UNDERCROFT', text: 'A TRAP THAT WAS A MAN. THE UNQUIET WAKE ARE THE DEAD HE WOULD NOT LET LIE, GROWN STRANGE IN THE KEEPING.' },
  gutspool: { name: 'Gutspool', where: "TANNERS' STEPS", text: 'A TANNER WHO NEVER LEFT THE STEPS. HIS OWN GUT IS THE HOOK ON HIS WINCH.' },
  waxvicar: { name: 'The Wax Vicar', where: 'THE ROYAL CHAPEL', text: 'A VICAR OF THE ROYAL CHAPEL WHOSE CANDLES BURNED DOWN INTO HIM. HE STILL LIGHTS THEM.' },
  tollhusk: { name: 'Toll Husk', where: 'THE ROYAL CHAPEL', text: 'THE HUSK OF A BELL-RINGER. IT SWINGS A CLAPPER FOR A BELL THAT IS NOT THERE.' },
  hivesexton: { name: 'Hive Sexton', where: 'THE BONE YARDS', text: 'A SEXTON OF THE BONE YARDS, HIS CHEST A HIVE. THE BEES DO NOT LET HIM DIE.' },
  pallchoir: { name: 'The Pall Choir', where: 'THE BONE YARDS', text: 'PALLBEARERS WHO NEVER SET THEIR COFFIN DOWN. THE ONE INSIDE IS STILL REACHING OUT.' },
  brineclaw: { name: 'Brineclaw', where: 'THE DROWNED WHARF', text: 'A DOCKHAND THE TIDE BROUGHT BACK WITH A CLAW WHERE HIS ARM WAS.' },
  glasslung: { name: 'Glass Lung', where: "THE ALCHEMIST'S LABORATORY", text: 'A DOCTOR OF THE LABORATORY WHO BREATHES ACID THROUGH A LUNG OF GLASS.' },
  rednotary: { name: 'The Red Notary', where: 'THE MARBLE CLOISTER', text: 'THE NOTARY WHO RECORDED EVERY DEATH HE FORBADE. HIS HEAD HANGS BY ITS OWN SPINE.' },
  rackwalker: { name: 'Rackwalker', where: "TANNERS' STEPS", text: "A RACK MASTER OF THE TANNERS' YARDS WHO WALKS ON HIS OWN HOOKS." },
  sumpglutton: { name: 'Sump Glutton', where: 'THE UNDERCROFT', text: 'IT EATS WHAT THE UNDERCROFT WASHES DOWN, AND IT IS NEVER FULL.' },
};
export const PORTENTS = {
  tithepurse: { name: 'Tithe Purse', where: 'THE CHAINMARKET', text: "A PURSE THAT WALKS ON ITS COINS. THE CHAIN DUKE'S TITHE TOOK SO MUCH THAT THE TAKING CAME ALIVE." },
  wickeft: { name: 'Wick Eft', where: 'THE CINDER QUARTER', text: "A NEWT WITH A CANDLE'S WICK FOR A SPINE, BRED IN THE CHANDLERIES OF THE CINDER QUARTER." },
  shiverbun: { name: 'Shiver Hare', where: 'THE ROOKERIES', text: 'A HARE OF FROST AND NERVES. IT HAS NOT BEEN WARM SINCE THE MIDNIGHT FELL.' },
  scaldpot: { name: 'Madam Scald', where: "DUKES' ROW", text: 'A KITCHEN POT OF THE GREAT HOUSES THAT BOILED SO LONG IT LEARNED TO WALK. IT STILL SERVES.' },
  sawhelix: { name: 'Saw Helix', where: 'THE CLOCKWORK TOWER', text: 'A SPIRAL OF TEETH THAT CUTS THE HOURS SMALLER AND SMALLER.' },
  pinpriest: { name: 'Pin Priest', where: 'THE ROYAL CHAPEL', text: 'A PRIEST OF NEEDLES. THE CHAPEL PRAYS TO VELSCOUR NOW, AND HE PINS THE PRAYERS DOWN.' },
  inkray: { name: 'Ink Ray', where: 'THE LONG LIBRARY', text: "A RAY OF SPILLED INK THAT SWIMS THE LIBRARY'S DARK. IT HAS READ NOTHING." },
  emberkite: { name: 'Char Kestrel', where: 'THE FOUNDRY', text: "A KESTREL OF CHARCOAL THAT HUNTS THE FOUNDRY'S UPDRAUGHTS." },
  molarfly: { name: 'Wisdom Fly', where: "THE ALCHEMIST'S LABORATORY", text: "A FLY WITH A WISDOM TOOTH FOR A BODY, HATCHED IN THE LABORATORY'S JARS." },
  rosaryfinch: { name: 'Rosary Finch', where: 'THE MARBLE CLOISTER', text: 'A FINCH STRUNG ON ROSARY BEADS. IT COUNTS PRAYERS NOBODY SAYS.' },
  clotrose: { name: 'Clot Rose', where: 'THE THORN CONSERVATORY', text: 'A ROSE THAT BLOOMS IN CLOTTED RED. NOTHING IN THE CONSERVATORY IS ALLOWED TO WILT.' },
  pailworm: { name: 'Well Wisher', where: 'THE UNDERCROFT', text: "A WORM COILED IN THE UNDERCROFT'S LAST WELL. IT GRANTS NOTHING." },
  adderquill: { name: 'Adder Quill', where: 'THE LONG LIBRARY', text: "AN ADDER OF QUILLS. THE LIBRARY'S PENS GREW TEETH WHEN THE WRITING STOPPED." },
  tripepipe: { name: 'Tripe Pipe', where: "TANNERS' STEPS", text: "A WALKING GUT OF THE TANNERS' VATS, PIPING STEAM." },
  kingbolete: { name: 'King Bolete', where: 'THE THORN CONSERVATORY', text: 'A MUSHROOM KING OF THE ROT BEDS. IT HAS NEVER BEEN ALLOWED TO DIE BACK.' },
  pearlwidow: { name: 'Pearl Widow', where: 'THE DROWNED WHARF', text: 'A SPIDER OF PEARL AND SILT. SHE WEAVES THE DROWNED A SECOND TIME.' },
  kelpieflame: { name: "Sailor's Lantern", where: 'THE DROWNED AQUEDUCT', text: 'A LANTERN THAT DRIFTS THE AQUEDUCT, LEADING NO SHIP HOME.' },
  gibbetmoon: { name: 'Gibbet Moon', where: 'THE FROZEN OBSERVATORY', text: "A HANGED MOON FROM THE OBSERVATORY'S DOME. IT WAXES OVER THE BREACH." },
  mourninglace: { name: 'Mourning Lace', where: 'THE GALLERY OF MIRRORS', text: "LACE FROM A WIDOW'S VEIL THAT CAME LOOSE AMONG THE MIRRORS AND KEPT ON MOURNING." },
  squidcrown: { name: 'Calamari Regent', where: 'THE OUBLIETTE', text: 'A SQUID THAT WEARS A CROWN IN THE OUBLIETTE. NOBODY THERE IS IN A PLACE TO OBJECT.' },
  briarhart: { name: 'Briar Hart', where: 'THE CASTLE APPROACH', text: 'A STAG OF BRIARS ON THE APPROACH. IT WAS A WHITE HART ONCE, IN THE OLD STORIES.' },
  kilnbadger: { name: 'Kiln Badger', where: 'THE CINDER QUARTER', text: 'A BADGER BAKED HARD IN A KILN. IT DIGS THROUGH HOT ASH.' },
  mirelynx: { name: 'Fen Lynx', where: 'THE DROWNED WHARF', text: 'A LYNX OF THE FENS THAT CAME IN WITH THE TIDE AND STAYED.' },
  saltbison: { name: 'Salt Bison', where: 'THE DROWNED AQUEDUCT', text: 'A BISON CRUSTED IN SALT THAT WADES THE AQUEDUCT, HEAVY AS A CART.' },
  pallsteed: { name: 'Pall Steed', where: 'THE CASTLE KEEP', text: "A HORSE UNDER A FUNERAL PALL. IT STILL DRAWS THE KEEP'S HEARSE TO NOWHERE." },
  fleamheron: { name: 'Fleam Heron', where: "TANNERS' STEPS", text: "A HERON WITH A BLOODLETTER'S BEAK, WADING THE RED RUNOFF OF THE VATS." },
  choirdodo: { name: 'Choir Dodo', where: 'THE ROYAL CHAPEL', text: "A DODO IN A CHOIR ROBE. IT SINGS THE LORD'S HYMNS OFF KEY AND WILL NOT STOP." },
  keystrider: { name: 'Key Strider', where: 'THE ARMOURY', text: 'A STRIDER OF KEYS. NINETY-FOUR ARE MISSING FROM ITS RING, AND IT IS STILL LOOKING.' },
  velvetfan: { name: 'Velvet Fan', where: "DUKES' ROW", text: "A COURTIER'S FAN OF VELVET AND RIBS, STILL DANCING AT A BALL LONG OVER." },
  gallowibis: { name: 'Gallows Ibis', where: 'THE BONE YARDS', text: 'AN IBIS THAT ROOSTS ON THE GIBBETS, PICKING OVER WHAT THE ASHWARDENS LEAVE.' },
  mousquet: { name: 'The Rat Cadet', where: 'BARRACKS WARD', text: "A RAT IN A CADET'S COAT, DRILLED BY GENERAL VARKOTH'S SERGEANTS UNTIL IT MARCHED." },
  mothnun: { name: 'Luna Sister', where: 'THE MARBLE CLOISTER', text: 'A SISTER OF MOTHS. SHE KEEPS VIGIL FOR A MOON THAT DOES NOT RISE.' },
  eelsurgeon: { name: 'The Eel Surgeon', where: "THE ALCHEMIST'S LABORATORY", text: "AN EEL IN A SURGEON'S APRON. THE LABORATORY TEACHES ITS DEAD TO CUT." },
  stagreeve: { name: 'The Horn Reeve', where: 'THE BARBICAN', text: 'A REEVE WITH THE HORNS OF A STAG, WHO COUNTS EVERY ONE WHO PASSES THE BARBICAN.' },
  jackofclubs: { name: 'Knave of Thorns', where: "MAGES' RISE", text: "A KNAVE OF THORNS THAT WALKED OFF A WARDWRIGHT'S CARD TABLE." },
  oastfather: { name: 'Father Oast', where: 'THE FOUNDRY', text: 'A KILN-HOUSE PRIEST WHO ROASTS WHATEVER THE CASTLE GIVES HIM TO BURN.' },
  yokewife: { name: 'The Yoke Wife', where: "DUKES' ROW", text: 'A WIFE UNDER A WATER YOKE, CARRYING BUCKETS TO A HOUSE THAT NEVER DRINKS.' },
  dirgeorgan: { name: 'Dirge Organ', where: 'THE THRONE SPIRE', text: 'AN ORGAN THAT PLAYS HIS DIRGE FOR EVERYONE WHO WAS NOT ALLOWED TO DIE.' },
  charnelape: { name: 'Charnel Ape', where: 'THE MENAGERIE', text: "AN APE FROM THE MENAGERIE'S CHARNEL PIT, STRONGER EVERY TIME IT IS PUT DOWN." },
  glacierabbot: { name: 'Abbot of Rime', where: 'THE OUTER RAMPARTS', text: 'AN ABBOT FROZEN AT HIS PRAYERS ON THE RAMPARTS. THE RIME HAS GROWN HIM TALL.' },
};
export const LETTERS = {
  ph_winch: { name: 'The Barbican Winch', text: "HAULED, THE CHAINS RAN OUT AND THE CITY'S INNER GATES WENT UP. THE PENNYLESS SAY IT WAS THE FIRST GOOD NEWS IN A LIFETIME." },
  ph_curfew: { name: 'The Curfew Pass', text: "A PASS UNDER THE CHAIN DUKE'S RED SEAL. THE PENNYLESS FORGE THEM BY THE DOZEN. THIS ONE IS REAL." },
  ph_pennyless: { name: 'The Bitten Copper', text: 'THE PENNYLESS OF THE CINDER QUARTER SEND A BITTEN COPPER WITH EVERY ONE THEY HIDE. SHOW IT, AND A DOOR OPENS.' },
  ph_rook: { name: 'The Rookery Key', text: 'AN IRON KEY WITH A BLACK BEAD. THE ROOFS OF THE ROOKERIES OPEN TO IT.' },
  ph_sluice: { name: 'The Sluice Wheel', text: "TURNED, THE LOCK OF THE WHARF DRAINED. ON THE FAR SIDE SOMEONE LIT A GREEN LAMP: THE QUIET WATCH HAD SEEN IT." },
  ph_charnel: { name: 'The Bone Key', text: 'THE ASHWARDENS KEEP IT FOR THE CHARNEL POSTERN, TO CARRY THE DEAD OUT OF THE BONE YARDS AND BURN THEM. ASH DOES NOT GET UP.' },
  ph_quiet: { name: 'The Green Letter', text: "UNDER THE QUIET WATCH'S GREEN SEAL: THE BEARER IS ONE OF OURS. LET HIM THROUGH TO DUKES' ROW, AND FORGET HIS FACE." },
  ph_parade: { name: "Varkoth's Seal", text: "GENERAL VARKOTH'S OWN SEAL, IN RED WAX. THE PARADE GATE OPENS TO IT, ONTO THE CASTLE APPROACH." },
  ph_wards: { name: 'The Ward-Glass', text: "A SHARD OF THE GLASS THAT HELD THE CITY'S MAGIC FOR THE CASTLE. CRACKED, IT LEAKS A LITTLE BACK INTO THE WELLS." },
  ph_skim: { name: 'The Skimming Irons', text: 'A COBBLER OF THE LOWEST STREET IN PHOBOS MADE THEM THE WEEK THE RIVER ROSE, AND LEFT A LIGHT IN THE WINDOW SO THAT SOMEBODY WOULD FIND THEM. NOBODY WHO SAW THE LIGHT COULD GET TO IT.' },
  ph_break: { name: 'The Breaker Irons', text: 'THE SMITH OF THE WHISPERING MINES BET A WEEK\'S SILVER THAT HE COULD SHOE A MAN SO HE WOULD NEVER SLIP. HE WAS RIGHT. THE MAN WENT STRAIGHT DOWN, THROUGH THREE LEVELS, AND CAME UP THE LADDERS TO COLLECT.' },
  ph_spring: { name: 'The Springheel Irons', text: 'THE HEAD GARDENER OF THE HANGING GARDENS HAD THEM MADE WHEN HIS GRACE WOULD NOT PAY FOR A LADDER. HE WAS NEVER SEEN TO USE A STAIR AGAIN.' },
  ph_gilded: { name: 'The Gilded Key', text: "DUKE ORMOLU'S KEY TO HIS REDOUBT. HE DINED AT THE CASTLE ON IT FOR YEARS, AND NEVER ASKED WHAT WAS SERVED." },
};
export const LORDS = {
  procession_17: 'ODRAN ASKED FOR A GRAVE WIDE ENOUGH FOR TWO. THE HORSE ASKED FOR NOTHING.',
  procession_18: 'THE CONGREGATION FLED THE FIRE. THE CHAPEL FOLLOWED THEM HOME.',
  procession_19: 'WHEN THE KING WOULD NOT STAY DEAD, HIS BEARERS TOOK THE LONG WAY TO THE VAULT.',
  procession_20: 'IT WORE OUT NINE DYNASTIES BEFORE IT LEARNED TO WALK.',
  procession_37: 'THE GUNS ON THE WALL WERE CAST FROM THE SILVER OF HER DOWRY.',
  procession_38: 'THREE MEN HAULED THE BELL BACK UP. THE DIVER HAD GONE IN ALONE.',
  procession_39: 'THE ROAD TO THE CASTLE RESTS ON HIS SHOULDERS. HIS OPEN HAND IS A STEP.',
  procession_40: 'AFTER THE LAST KING DIED, MALREC KEPT THE COURT IN ITS SEATS FOR ANOTHER WINTER.',
  caldris: 'THE LAST KNIGHT OF THE RED VIGIL. HE KEPT BOTH HIS VOWS ON THE BANK OF THE MOAT.',
  road: 'HE DUG THE GRAVES ON THE VESPER ROAD AND SAW THAT NONE OF THEM STAYED FILLED.',
  hall: 'THE KEEPER OF THE GREAT DOOR, WHO LET IN THE GUESTS FOR THE MIDNIGHT DINNERS.',
  cloister: 'THE WARDEN OF THE MARBLE CLOISTER, WHO KEPT IT STILL WHILE THE WORLD OUTSIDE WENT ON DYING.',
  undercroft: 'HE KEPT THE LARDERS UNDER THE GREAT HALL. ONDINE WILL NOT SAY WHAT HE KEPT IN THEM.',
  chapel: 'THE ABBESS TURNED THE ROYAL CHAPEL TO HIS WORSHIP, AND EMPTIED HERSELF TO MAKE ROOM.',
  stacks: 'THE LAST ARCHIVIST HUNTED THE STACKS FOR ANYONE WHO STILL READ. HE NEVER FOUND THE PELLS.',
  lab: 'THE CHOIR OF THE LABORATORY: MADE, NOT BORN, AND PROMISED THEY WOULD NEVER DIE.',
  aqueduct: 'A THING OF THE SLUICES, FED ON WHAT THE AQUEDUCT CARRIED DOWN FROM THE CASTLE. A GATE TOOK ITS JAW, SO IT TOOK THE GATE. IT SEES BADLY AND HEARS EVERYTHING.',
  ossuary: 'THE OSSUARY\'S SHELVES RAN OUT, AND THE BONES BUILT THEMSELVES A KEEPER. IT WEARS THE CHANDELIER THAT FELL ON IT, AND IS FOREVER LOSING ITS HEAD.',
  armoury: 'TWO CASTELLANS, ONE KEY EACH, AND NINETY-FOUR LOCKS BETWEEN THEM.',
  conservatory: 'MOTHER NETTLE KEPT THE GARDEN FROM WILTING, AND KEPT IT SO FOR TWO HUNDRED YEARS.',
  menagerie: 'A BEAST OF MANY BEASTS, BRED IN THE MENAGERIE FROM WHAT WOULD NOT STAY DEAD.',
  alpha: 'KING OF THE MOONFANG, WHILE HE STILL WALKED HOME A MAN IN THE MORNINGS. THE MENAGERIE GAVE HIM A COLLAR, AND FOR THE CROWDS IT GAVE HIM BACK HIS CROWN.',
  mirrors: 'HIS OWN FACE, WAITING IN THE OLDEST GLASS. IT KNEW HIM BETTER THAN HE WOULD HAVE LIKED.',
  foundry: 'THE TYRANT STOKED THE CASTLE\'S FIRES WITH STOLEN MAGIC, AND STOKED THEM HOTTER.',
  clock: 'A KNIGHT WHO COUNTED THE CASTLE\'S MINUTES, EVERY ONE OF THEM VELSCOUR\'S.',
  observatory: 'THE SEER WATCHED THE BREACH BEHIND THE SKY AND THE FOUR THAT CIRCLE IT, AND WENT BLIND WATCHING.',
  ramparts: 'THE WYVERN OF THE OUTER RAMPARTS, THAT RODE THE STORMS ROUND THE HIGH WARDS.',
  oubliette: 'THE GAOLER OF THE OUBLIETTE, WHOSE CELLS WERE NEVER EMPTIED BY DEATH.',
  keep: 'THREE HERALDS WHO CRIED HIS TITLES FROM THE KEEP. HEALER WAS NEVER AMONG THEM.',
  spire: 'A HEALER, ONCE. HE WOULD NOT LET THE DAWN TAKE ANYONE AGAIN, AND HE CALLED IT MERCY.',
  barbican: 'THE CAPSTAN BULL TURNED THE GREAT WINCH OF THE BARBICAN AND KEPT THE CITY SHUT.',
  cinder: 'THE BURNT CHANDLER MADE CANDLES IN THE CINDER QUARTER, AND HUNTED THE PENNYLESS BY THEIR LIGHT.',
  rookeries: 'THE PLAGUE ROOK KEPT THE ROOFS, AND THE SICK UNDER THEM.',
  chainmarket: 'THE CHAIN DUKE TOOK THE CASTLE\'S TITHE OUT OF EVERY TRADE IN PHOBOS, LINK BY LINK.',
  wharf: 'THE SLOUGH HERMIT LIVED IN THE MUD OF THE DROWNED WHARF AND CALLED THE DROWNED HOME.',
  tanners: 'THE LANTERN PROVOST WATCHED THE STEPS FROM EVERY LAMP. THE QUIET WATCH WALKED BETWEEN THEM.',
  boneyards: 'THE ROW WARDEN KEPT THE BONE YARDS FOR THE CASTLE, AND THE ASHWARDENS BURNED WHAT HE KEPT.',
  barracks: 'GENERAL VARKOTH HELD THE BARRACKS WARD AND KEPT THE CURFEW HE CALLED THE LORD\'S MERCY.',
  magesrise: 'THE WARDWRIGHT RAISED THE WARDS THAT HELD THE CITY\'S MAGIC FOR THE CASTLE.',
  dukesrow: 'DUKE ORMOLU DINED AT HIS GRACE\'S TABLE AND NEVER ASKED WHAT WAS SERVED.',
  approach: 'THE GATE CAPTAIN HELD THE LAST GATE BEFORE THE CASTLE. NOBODY HAD EVER PASSED IT.',
};
export const CODEX_ENTRIES = { plaques: PLAQUES, wakes: WAKE, portents: PORTENTS, letters: LETTERS, lords: LORDS };
export const SECTIONS = ['plaques', 'wakes', 'portents', 'letters', 'bosses'];
export const emptyCodex = () => ({ plaques: [], wakes: [], portents: [], letters: [], bosses: [] });
// a save's codex made whole: every list there, of known ids, and what the save already shows (lords down, keys held)
export function fixCodex(s) {
  const c = s.codex && typeof s.codex === 'object' ? s.codex : {}, out = emptyCodex();
  const known = { plaques: new Set(PLAQUES.map((q) => q.id)), wakes: new Set(Object.keys(WAKE)), portents: new Set(Object.keys(PORTENTS)), letters: new Set(Object.keys(LETTERS)), bosses: new Set(Object.keys(LORDS)) };
  for (const k of SECTIONS) for (const id of Array.isArray(c[k]) ? c[k] : []) if (typeof id === 'string' && known[k].has(id) && !out[k].includes(id)) out[k].push(id);
  for (const a of Object.keys(s.bosses || {})) if (known.bosses.has(a) && !out.bosses.includes(a)) out.bosses.push(a);
  for (const a of Object.keys(s.abil || {})) if (s.abil[a] && known.letters.has(a) && !out.letters.includes(a)) out.letters.push(a);
  s.codex = out; return s;
}
const nameOf = (k, id) => (k === 'plaques' ? (PLAQUES.find((q) => q.id === id) || {}).name : k === 'wakes' ? WAKE[id] && WAKE[id].name : k === 'portents' ? PORTENTS[id] && PORTENTS[id].name : k === 'letters' ? LETTERS[id] && LETTERS[id].name : null);
// set an entry into the book; a new one says so on a slim tab from the top edge (src/ui.js), unless quiet
export function codexAdd(k, id, quiet = false) {
  const s = G.save; if (!s || !id) return false;
  if (!s.codex) fixCodex(s);
  const l = s.codex[k]; if (!l || l.includes(id)) return false;
  if (k === 'plaques' && !PLAQUES.some((q) => q.id === id)) return false;
  if (k === 'wakes' && !WAKE[id]) return false; if (k === 'portents' && !PORTENTS[id]) return false; if (k === 'letters' && !LETTERS[id]) return false; if (k === 'bosses' && !LORDS[id]) return false;
  l.push(id);
  const nm = nameOf(k, id); if (!quiet && nm) (G.gets = G.gets || []).push({ codex: nm, t: 0 });
  return true;
}
// a foe slain: one of the Wake or the Portents goes into the book
export function codexKill(kind) { if (WAKE[kind]) codexAdd('wakes', kind); else if (PORTENTS[kind]) codexAdd('portents', kind); }
// how much of the book is filled (0..1), for the ledger at the end
export function codexShare(s) {
  const c = (s && s.codex) || emptyCodex(), all = PLAQUES.length + Object.keys(WAKE).length + Object.keys(PORTENTS).length + Object.keys(LETTERS).length + Object.keys(LORDS).length;
  return (c.plaques.length + c.wakes.length + c.portents.length + c.letters.length + c.bosses.length) / all;
}

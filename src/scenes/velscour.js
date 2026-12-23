// LORD VELSCOUR'S SENDINGS in the castle (src/castlescenes.js): his face by the right lens (H), or the whole small man by the wrong one (V), and Gribb (g), who
// works the machine and is never seen. What he is like is in docs/CUTSCENES.md: grand, easily hurt, and very quiet whenever it comes near Lisandra or the girl.
// He never owns that the small man is the size he is: it is the lens. (Lord Straker finds that out in the throne room, src/throne.js.)
import { AREAS } from '../castle.js';
const allFell = (s) => ['hall', ...AREAS.map((a) => a.id)].every((a) => a === 'spire' || (s.bosses || {})[a]);   // every lord of the castle but himself
export const VELSCOUR = [
  // ---- the Grand Entrance: he is made welcome
  { id: 'v_hall', room: 'hall', at: [78, 18], lens: 'head', lamp: [-134, 1], who: { W: { prop: 'web', at: -84, up: 178 } }, mid: 30, script: (K) => { const { S, H, g, wait } = K; return [
    K.start(16), K.head(26, 'calm'), wait(16), H('LORD STRAKER. YOU STAND IN MY HOUSE.', 'calm'), S('YOUR DOOR LET ME IN.'), H('WE WILL NOT SPEAK OF THE DOOR.', 'shut', { small: true }), wait(14),
    H('LOOK UPON IT! ELEVEN HUNDRED ROOMS! AND IN EVERY ONE OF THEM, A WAY TO DIE!', 'rage', { loud: 1 }), wait(20), S('WHO DUSTS IT?'), wait(24), H('WHAT?', 'calm'), S('ELEVEN HUNDRED ROOMS. WHO DUSTS THEM?'), wait(20), H('…GRIBB. WHO DUSTS THEM?', 'calm'),
    g('NOBODY, MY LORD. THE MAIDS ARE ALL DEAD.'), H('THEY STILL COME IN, DO THEY NOT?', 'hard'), g('OH YES, MY LORD. BUT THEIR HEARTS ARE NOT IN IT.'), H('THEN WHERE ARE THEIR HEARTS?', 'hard'), g('IN THE PANTRY, MY LORD. LABELLED.'), wait(26),
    S('THERE IS A COBWEB UP THERE WITH A CHAIR IN IT.'), H('THAT IS ATMOSPHERE!', 'rage', { loud: 1 }), S('IT IS A CHAIR.'), wait(10), H('ENOUGH! CLIMB, THEN, STRAKER! CLIMB, AND KNOW THAT IN EVERY SHADOW I SHALL BE THERE! WATCHING! WAITING! AND—', 'rage', { loud: 1, cut: true }),
    S('DUSTING?'), wait(50), H('…PUT HIM OUT, GRIBB.', 'shut'), g('WE CAN ONLY PUT YOU OUT, MY LORD.'), H('THEN PUT ME OUT!', 'rage', { loud: 2 }), K.out(), wait(44),
    g('THERE IS A DUSTER BY THE DOOR, SIR. IF YOU ARE PASSING.', { small: true }), wait(24),
  ]; } },

  // ---- the vessel behind the Marble Warden: he presents the bill
  { id: 'v_bill', room: 'cloister_i', at: [29, 23], after: 'cloister', near: 60, man: -48, lens: 'man', lamp: [124, -1], who: { B: { prop: 'bill_0', at: 6, hide: 1 } }, mid: 20, script: (K) => { const { S, V, g, wait } = K; return [
    K.start(14), K.man(58, 'idle'), wait(14), V('THAT WAS MY MARBLE WARDEN.', 'point'), S('IT WAS.'), V('HE WAS CARVED FROM ONE SINGLE BLOCK! FOUR HUNDRED YEARS AGO!', 'talk'), S('HE IS SEVERAL BLOCKS NOW.'), wait(16),
    V('GRIBB! THE BILL!', 'stamp', { loud: 1 }), K.show('B', { drop: 60, sound: 'cast' }), wait(40), g('ONE WARDEN, MARBLE. FOUR SQUIRES. THREE WINDOWS. ONE DOOR.'), S('THE DOOR WAS OPEN.'), g('IT WAS NOT WHEN YOU BEGAN, SIR.'), K.swap('B', 'bill_1'), K.sound('cast'), g('AND ONE HUNDRED AND TWELVE CANDLES.'), wait(20),
    V('A HUNDRED AND TWELVE? WHO HITS A CANDLE?', 'talk'), S('THERE IS MONEY IN THEM.'), wait(40), V('…GRIBB. HE HAS FOUND THE MONEY.', 'aside', { small: true }), S('YOU KEEP YOUR MONEY IN THE CANDLES?'),
    V('IT IS THE LAST PLACE THAT ANYBODY WOULD LOOK!', 'stamp', { loud: 1 }), S('IT WAS THE FIRST THING I HIT.'), wait(30), K.swap('B', 'bill_2'), K.sound('cast'),
    V('YOU WILL PAY ME BACK EVERY COPPER OF IT, STRAKER, BEFORE YOU KILL ME!', 'point'), S('AND IF I KILL YOU FIRST?'), V('THEN GRIBB WILL WRITE TO YOU! EVERY MONTH! YOU DO NOT KNOW WHAT THAT IS LIKE!', 'stamp', { loud: 1 }), wait(20),
    K.out(), wait(30), K.topple(), wait(50), g('THAT IS ONE HUNDRED AND THIRTEEN, SIR. IT WAS YOUR SCARF.', { small: true }), wait(10), K.sound('cast'), K.swap('B', 'bill_3'), wait(60),
  ]; } },

  // ---- the first cellar of the Undercroft: he is not frightened of it
  { id: 'v_larder', room: 'undercroft_j', at: [46, 23], flat: 1, near: 44, lens: 'man', lamp: [182, -1], who: { W: { foe: 'broodmother', at: 112, hide: 1, up: 18, clip: 'idle', name: 'AGNES' } }, mid: 44, script: (K) => { const { S, V, g, wait } = K; return [
    K.start(14), K.man(56, 'grand'), wait(8), V('YOU ARE BENEATH ME NOW, STRAKER! YOU ALWAYS WERE, BUT NOW THERE ARE STAIRS!', 'grand', { loud: 1 }), S('IT SMELLS OF CHEESE.'), V('IT SMELLS OF FEAR!', 'point'), S('IT IS QUITE A RIPE FEAR.'), wait(10),
    K.show('W', { drop: 150, sound: 'land' }), V('DOWN HERE IN THE DARK DWELL THINGS THAT I MYSELF HAVE BRED, FAT AND PALE AND SILENT, WITH TOO MANY—', 'talk', { cut: true }), g('MY LORD. DO NOT TURN ROUND.'), wait(16), K.pose('idle', { away: 1 }), wait(30),
    V('AAAH!', 'hop', { loud: 2, away: 1, hold: 10 }), K.go(4, 'hop'), S('SHE CANNOT SEE YOU. YOU ARE A PICTURE.'), V('SHE KNOWS THAT I AM HERE!', 'stamp', { loud: 1, away: 1 }), S('YOU BRED HER.'), V('I WAS FACING MY FEAR!', 'huff', { away: 1 }), S('HOW DID THAT GO?'), wait(12), V('IT GREW!', 'stamp', { loud: 2, away: 1 }), wait(14),
    K.walk('W', 90, { v: 0.6, on: 1, gait: 'idle', then: 'idle' }), V('KILL IT, STRAKER. I ORDER YOU TO KILL IT. I ASK YOU. I WILL OWE YOU A FAVOUR.', 'huff', { away: 1 }), S('SAY THE WORD.'), V('WHAT WORD?', 'huff', { away: 1 }), S('YOU KNOW WHICH WORD.'), wait(40), V('…PLEASE.', 'aside', { small: true, away: 1 }), wait(30),
    S('NO. I LIKE HER.'), V('HER?', 'stamp', { loud: 1 }), g('HER NAME IS AGNES, MY LORD. SHE HAS HAD HER EGGS.'), wait(34), V('…WHERE?', 'idle', { small: true }), wait(16), g('YOU HAVE NOT BEEN USING THE BLUE SLIPPERS, MY LORD?'), wait(50), K.out(), wait(40), g('HE HAS FAINTED, SIR.', { small: true }), wait(14), S('AFTER YOU, AGNES.'), wait(10), K.loose('W'),
  ]; } },

  // ---- the first nave of the Royal Chapel: he is Heaven
  { id: 'v_chapel', room: 'chapel_15', at: [19, 23], lens: 'head', lamp: [-134, 1], mid: 30, script: (K) => { const { S, H, g, wait } = K, up = { name: 'A VOICE' }; return [
    K.start(16), K.tone('sine', 392, 392, 1.6, 0.1), K.tone('sine', 587, 587, 1.8, 0.07), wait(30), H('STRAKER… STRAKER…', 'calm', up), wait(8), H('THIS IS THE VOICE OF HEAVEN. TURN BACK, MY SON.', 'calm', up), wait(20), S('YOU SOUND LIKE VELSCOUR.'), H('…HEAVEN SOUNDS LIKE A GREAT MANY THINGS.', 'calm', up),
    g('SHALL I DO THE THUNDER NOW, MY LORD?'), H('NOT YET.', 'calm', { ...up, small: true }), S('HEAVEN HAS A GRIBB?'), wait(20), H('…HEAVEN HAS EVERYTHING. THUNDER, GRIBB!', 'calm', { ...up, loud: 1 }), wait(6), K.sound('clang'), K.sound('knock'), wait(30), S('THAT WAS A TRAY.'), g('IT WAS THE GOOD TRAY, SIR.'), wait(14),
    H('KNEEL, SINNER! HEAVEN KNOWS ALL THAT YOU ARE!', 'calm', { ...up, loud: 1 }), S('WHAT IS MY MOTHER\'S NAME?'), wait(50), H('…MARGARET.', 'calm', { ...up, small: true }), S('NO.'), H('IT BEGINS WITH AN M. IT ALWAYS BEGINS WITH AN M!', 'calm', up), wait(30),
    K.head(26, 'rage'), H('VERY WELL! IT WAS I ALL ALONG!', 'rage', { loud: 2 }), S('I AM ASTONISHED.'), g('YOU WERE VERY CONVINCING, MY LORD.'), H('THANK YOU, GRIBB.', 'shut', { small: true }), wait(30),
    H('DO YOU KNOW WHAT THEY PRAYED FOR IN HERE, STRAKER? ALL OF THEM? FOR FOUR HUNDRED YEARS?', 'calm'), wait(16), H('MORE TIME. THAT WAS ALL. ONLY A LITTLE MORE TIME. AND NOBODY EVER ANSWERED THEM BUT ME.', 'calm'), wait(50),
    S('AND DID THEY THANK YOU?'), wait(90), H('…THUNDER, GRIBB.', 'shut', { small: true }), wait(24), K.sound('clang'), wait(12), K.out(), wait(24),
  ]; } },

  // ---- the first aisle of the Stacks: he has to keep his voice down
  { id: 'v_library', room: 'stacks_1r', at: [60, 23], lens: 'head', lamp: [-134, 1], who: { Z: { prop: null, at: -230, as: 'archivist', tall: 90 } }, mid: 30, script: (K) => { const { S, H, g, wait } = K, Z = K.by('Z'), q = { small: true }; return [
    K.start(16), K.head(26, 'rage'), H('STRAKER! NOW YOU WILL KNOW THE MEANING OF—', 'rage', { loud: 2, cut: true }), K.noise(0.5, 0.2, 5200, 4200, 2, 'highpass'), Z('SHHH.'), wait(30), H('…THE MEANING OF PAIN.', 'calm', q), wait(16), S('WHY ARE WE WHISPERING?', q), H('IT IS A LIBRARY.', 'calm', q), S('IT IS YOUR LIBRARY.', q),
    H('THE ARCHIVIST TOOK AWAY MY CARD.', 'shut', q), wait(16), S('YOU ARE THE LORD OF THE CASTLE.', q), H('THAT IS WHAT I SAID!', 'hard', { loud: 1, hold: 4 }), K.noise(0.5, 0.2, 5200, 4200, 2, 'highpass'), Z('SHHH.'), H('…THAT IS WHAT I SAID.', 'shut', q), wait(10),
    S('WHAT DID YOU DO?', q), H('ONE BOOK. IT IS ONE BOOK, AND IT IS A LITTLE LATE.', 'calm', q), S('HOW LATE?', q), H('…THE AUTHOR HAS DIED SINCE. TWICE.', 'shut', q), wait(20), S('WHICH BOOK?', q), H('IT DOES NOT MATTER WHICH BOOK.', 'hard', q), S('WHICH BOOK?', q), wait(30),
    H('"ON BEING LIKED". VOLUME ONE.', 'shut', q), wait(44), S('WHAT ABOUT VOLUME TWO?', q), wait(10), Z('WE DID NOT THINK THAT THERE WAS ANY POINT.'), wait(40), H('I SHOULD HAVE THIS WHOLE PLACE BURNED TO THE—', 'rage', { loud: 2, cut: true }), K.noise(0.7, 0.3, 5200, 4200, 2, 'highpass'), Z('SHHH!', null, { loud: 1 }), K.out(), wait(24), K.cap(2), K.sound('clank'), wait(40),
    g('THE LENS HAS BEEN TAKEN AWAY, MY LORD. WE MAY HAVE IT BACK AT THE END OF TERM.', q), wait(20), S('SORRY.', q), Z('WIPE YOUR FEET.'), wait(20),
  ]; } },

  // ---- the first bench of the Laboratory: there are two of him
  { id: 'v_two', room: 'lab_2b', at: [60, 23], lens: 'man', lamp: [168, -1], mid: 44, script: (K) => { const { S, V, V2, g, wait } = K; return [
    K.start(14), K.man(36, 'grand'), V('LORD STRAKER! TREMBLE! FOR THERE IS BUT ONE VELSCOUR IN ALL THE WOR—', 'grand', { loud: 1, cut: true }), K.two(96, 'grand'), wait(24), V2('LORD STRAKER! TREMBLE!', 'grand', { loud: 1 }), wait(24), K.pose('idle', { away: 1 }), wait(36),
    V('…WHO IS THAT?', 'talk', { away: 1 }), V2('WHO IS THAT?', 'talk'), g('THE LENS HAS CRACKED, MY LORDS.'), wait(20), V('HE IS VERY HANDSOME.', 'aside', { away: 1, small: true }), V2('SO IS HE.', 'aside', { small: true }), wait(16),
    V('NOBODY IN THIS CASTLE EVER LISTENS TO ME.', 'sigh', { away: 1 }), V2('I LISTEN TO YOU.', 'tell'), V('YOU DO. YOU REALLY DO.', 'talk', { away: 1 }), S('SHALL I COME BACK LATER?'), V('QUIET!', 'stamp', { loud: 1, away: 1, hold: 4 }), V2('QUIET!', 'stamp', { loud: 1, hold: 12 }), wait(8),
    V('WE SHALL RULE TOGETHER! TWO LORDS, SIDE BY SIDE!', 'grand', { away: 1 }), V2('SIDE BY SIDE!', 'grand'), wait(24), S('IS THERE MORE THAN ONE THRONE?'), wait(60), V('…NO.', 'idle', { small: true, away: 1 }), V2('…NO.', 'idle', { small: true }), wait(50),
    V('SEIZE HIM!', 'point', { loud: 2, away: 1, hold: 4 }), V2('SEIZE HIM!', 'point', { loud: 2, hold: 16 }), wait(10), S('THAT WAS NEARLY A MINUTE.'), V('GRIBB! PUT HIM OUT!', 'stamp', { loud: 1, away: 1 }), V2('GRIBB! PUT HIM OUT!', 'stamp', { loud: 1 }), g('WHICH ONE, MY LORDS?'), V('THE UGLY ONE!', 'stamp', { loud: 2, away: 1, hold: 4 }), V2('THE UGLY ONE!', 'stamp', { loud: 2, hold: 10 }), wait(40),
    S('BOTH.'), g('VERY GOOD, SIR.'), K.out(), wait(30),
  ]; } },

  // ---- the relic behind the Sluice Leviathan: he is in the bath
  { id: 'v_bath', room: 'aqueduct_3g', at: [24, 23], after: 'aqueduct', near: 58, lens: 'head', lamp: [-120, 1], who: { F: { prop: 'suds', at: 95, up: 20, front: 1, hide: 1 } }, mid: 0, script: (K) => { const { S, H, g, wait } = K, hum = [[392, 0], [440, 14], [494, 28], [392, 42], [523, 60], [494, 74], [440, 88]]; return [
    K.start(10), K.sound('wheel'), K.head(-6, 'shut'), K.show('F'), ...hum.map(([f]) => [K.tone('sine', f / 2, f / 2, 0.3, 0.12), wait(15)]), H('LA, LA… TERROR… LA, LA… OF THE NIGHT…', 'shut'), wait(10), H('MORE HOT, GRIBB.', 'shut'), wait(16), S('EVENING.'), wait(40), H('…GRIBB. HOW LONG HAS THAT BEEN ON?', 'wide'), g('SINCE THE CHORUS, MY LORD.'), wait(20),
    S('I LIKED THE CHORUS.'), H('WHAT DO YOU WANT?', 'hard', { loud: 1 }), S('NOTHING. I KILLED THE LEVIATHAN.'), H('GOOD! FINE! CONGRATULATIONS! WHAT DOES THAT HAVE TO DO WITH…', 'hard'), wait(30), H('WHAT WAS THE LEVIATHAN SITTING ON?', 'calm'), S('A PLUG, I THINK.'), wait(50), K.sound('drain'), K.sink('F', 20, 0.035), wait(24),
    H('GRIBB. THE WATER IS GOING DOWN.', 'wide'), g('YES, MY LORD.'), H('GRIBB. TURN IT OFF.', 'hard'), g('THE WATER, MY LORD?'), wait(14), K.sound('drain'), H('THE LENS, GRIBB!', 'rage', { loud: 1 }), g('I HAVE SOAP ON MY HANDS, MY LORD.'), H('GRIBB! IT IS AT MY ELBOWS! IT IS AT MY… TURN IT OFF! TURN IT—', 'rage', { loud: 2, cut: true }), K.hide('F'), K.out(), wait(50),
    S('THANK YOU, GRIBB.'), wait(16), g('HE WILL BE PLEASED ABOUT THE CHORUS, SIR. WHEN HE IS DRY.', { small: true }), wait(20),
  ]; } },

  // ---- the vessel behind the Bone Colossus: he knew them
  { id: 'v_bones', room: 'ossuary_3z', at: [29, 23], after: 'ossuary', near: 130, duck: 0.16, lens: 'man', lamp: [124, -1], mid: 60, script: (K) => { const { S, V, g, wait } = K; return [
    K.start(16), K.seat(), K.man(58, 'sit'), wait(40), S('NO SPEECH?'), V('NOT IN HERE.', 'sit_talk', { then: 'sit' }), wait(50), V('IT WAS THE FEVER YEAR. THEY BROUGHT THEM TO ME IN CARTS, AND I LOST FOUR THOUSAND AND TWELVE.', 'sit_talk', { then: 'sit' }), wait(30), V('THIS IS THEM.', 'sit_talk', { then: 'sit' }), wait(60),
    V('THAT ONE. SECOND SHELF. HE WAS A BAKER. HE MADE ME A CAKE, THE DAY BEFORE. FOR TRYING.', 'sit_talk', { then: 'sit' }), S('WAS IT A GOOD CAKE?'), wait(20), V('IT WAS A TERRIBLE CAKE. HE HAD A FEVER.', 'sit_talk', { then: 'sit' }), wait(24), V('I ATE ALL OF IT.', 'sit_talk', { then: 'sit', small: true }), wait(60),
    S('WHAT WAS HIS NAME?'), wait(30), V('IT WAS… HE WAS…', 'sit_talk', { then: 'sit' }), wait(70), V('I KNEW IT. I KNEW EVERY ONE OF THEM.', 'sit_talk', { then: 'sit' }), wait(40), S('YOU KEPT THE BONES.'), wait(60), g('TOBIAS RUDD, MY LORD.', { small: true }), wait(60), V('…WHAT?', 'idle', { small: true }), g('I WROTE THEM DOWN. ALL OF THEM. IN CASE YOU EVER ASKED.', { small: true }), wait(90),
    V('TOBIAS RUDD.', 'idle', { small: true }), wait(50), V('…PUT IT OUT, GRIBB.', 'sigh', { small: true }), K.out(), wait(60),
  ]; } },

  // ---- the vessel behind Mother Nettle: he asks after the roses
  { id: 'v_roses', room: 'conservatory_52', at: [25, 23], after: 'conservatory', near: 72, duck: 0.2, dim: 0.35, lens: 'man', lamp: [124, -1], mid: 20, script: (K) => { const { S, V, g, wait } = K; return [
    K.start(14), K.man(58, 'idle'), wait(24), V('DID YOU SEE THE WHITE ONES? BY THE EAST PATH?', 'talk'), S('THEY TRIED TO EAT ME.'), V('YES. THEY DO THAT.', 'talk'), wait(40), V('LISANDRA PLANTED THEM.', 'talk', { small: true }), wait(40),
    V('SHE SAID A HOUSE LIKE THIS OUGHT TO HAVE ONE KIND THING IN IT.', 'talk'), S('IT HAS TEETH, NOW.'), wait(20), V('I ONLY WANTED THEM TO LAST! THEY DIED, STRAKER! EVERY WINTER! EVERY ONE OF THEM!', 'huff'), wait(30), S('AND THEN WHAT?'), wait(40), V('…AND THEN IT WAS SPRING, AND THEY CAME UP. AND SHE CLAPPED HER HANDS. EVERY YEAR. AS IF NOBODY HAD TOLD HER.', 'talk'), wait(60),
    V('SO I SPARED HER THE WINTER.', 'talk', { small: true }), wait(40), S('AND THE SPRING?'), wait(130), V('…SHE DID NOT CLAP.', 'sigh', { small: true }), wait(100),
    g('MY LORD? YOU ASKED ME TO REMIND YOU THAT YOU ARE TERRIFYING.', { small: true }), wait(30), V('…YES. THANK YOU, GRIBB.', 'idle'), V('STRAKER! YOU WILL NEVER… I WILL…', 'point', { loud: 1 }), wait(50), V('WERE THEY STILL WHITE?', 'idle', { small: true }), wait(30), S('YES.'), wait(50), K.out(), wait(50),
  ]; } },

  // ---- the way into the Foundry: it is too warm for the slide
  { id: 'v_melt', room: 'foundry_69', at: [9, 23], lens: 'head', lamp: [-134, 1], mid: 30, script: (K) => { const { S, H, g, wait } = K; return [
    K.start(14), K.head(26, 'hard'), H('WELCOME TO MY FURNACE, STRAKER! HERE ARE FORGED THE BLADES THAT WILL OPEN YOU LIKE A LETTER!', 'rage', { loud: 1 }), S('IT IS WARM.'), H('IT IS HELL!', 'rage', { loud: 1 }), g('MY LORD, THE SLIDE IS GETTING HOT.'), H('LET IT! I WAS BORN FOR THE FIRE!', 'rage', { loud: 1 }), wait(8),
    K.melt(0.25), g('IT IS ONLY THAT YOUR NOSE IS GOING, MY LORD.'), H('MY NOSE IS MAGNIFICENT.', 'hard', { voice: 'lord' }), g('IT IS ON YOUR CHIN, MY LORD.'), wait(16), H('GRIBB. HOW DO I LOOK?', 'calm', { voice: 'lord' }), wait(24), g('…WISE, MY LORD.'), wait(10), K.melt(0.6), K.sound('hiss'),
    S('YOU ARE DRIPPING.'), H('I DO NOT DRIP! I LOOM!', 'hard', { voice: 'beast', loud: 1 }), S('YOU ARE LOOMING ON THE FLOOR.'), wait(8), K.melt(1), H('STRAAAKER! I WILL HAAAUNT YOUR EEEVERY…', 'shut', { voice: 'mount', pace: 0.6 }), wait(10), K.melt(1.6), K.sound('hiss'), H('…MY EAR IS IN MY MOUTH.', 'shut', { voice: 'belly', small: true, pace: 0.7 }), K.sound('hiss'), K.out(), wait(50),
    g('THAT WAS THE ONLY ONE IN WHICH HE LIKED HIS NOSE, SIR.'), wait(24), S('IT WENT FIRST.'), wait(30),
  ]; } },

  // ---- under the great dial of the Clockwork Tower: every time it strikes, he slips back to where he began, and does not know it
  { id: 'v_late', room: 'clock_74', at: [48, 23], lens: 'man', lamp: [110, -1], mid: 24, script: (K) => { const { S, V, g, wait } = K, again = () => [K.sound('toll'), K.shake(3), K.knock(1), wait(12), K.knock(0), K.man(52, 'grand')], so = (t, o = {}) => V(t, 'grand', { loud: 1, ...o }); return [
    K.start(14), K.man(52, 'grand'), so('SO, STRAKER! YOU HAVE COME AT LAST TO THE TOWER OF TIME, WHERE EVERY HOUR IS MINE TO—', { cut: true }), again(), so('SO, STRAKER! YOU HAVE COME AT LAST TO THE TOWER OF TIME, WHERE EVERY—', { cut: true }), S('YOU HAVE SAID THAT.'), V('SAID WHAT?', 'idle'), again(), so('SO, STRAKER! YOU HAVE—', { cut: true }), K.pose('idle'), wait(16),
    g('IT IS THE CLOCK, SIR. EVERY TIME IT STRIKES HE GOES BACK TO THE BEGINNING. HE DOES NOT KNOW THAT HE HAS DONE IT.', { small: true }), wait(10), S('HE REMEMBERS NONE OF IT?', { small: true }), g('NOT A WORD, SIR.', { small: true }), wait(40), g('…SIR?', { small: true }), wait(20),
    S('WHAT ARE YOU AFRAID OF, VELSCOUR?'), V('I? AFRAID? THE DARK ITSELF ASKS ME TO LEAVE THE DOOR OPEN! I FEAR NOTHING!', 'grand', { loud: 1 }), wait(24), V('…EXCEPT GEESE.', 'aside', { small: true }), wait(24), again(),
    so('SO, STRAKER! YOU HAVE COME AT LAST TO THE—', { cut: true }), S('HONK.', { hold: 10 }), V('AAAH!', 'hop', { loud: 2, hold: 8 }), again(), so('SO, STRAKER! YOU HAVE COME—', { cut: true }), S('HONK.', { hold: 10 }), V('AAAH! WHO TOLD YOU?', 'hop', { loud: 2, hold: 10 }), again(), so('SO, STR—', { cut: true, hold: 1 }), S('HONK.', { hold: 10 }), V('AAAH!', 'hop', { loud: 2, hold: 8 }), again(),
    V('SO, STRAKER… WHY IS MY HEART GOING LIKE THAT?', 'idle'), wait(30), S('I COULD NOT SAY.'), wait(30), V('GRIBB. HE KNOWS SOMETHING. PUT IT OUT.', 'huff', { small: true }), g('YES, MY LORD.'), K.out(), wait(44),
    g('IT WAS ONE GOOSE, SIR. A LONG TIME AGO.', { small: true }), S('HOW OLD WAS HE?'), wait(24), g('FORTY-THREE.', { small: true }), wait(30),
  ]; } },

  // ---- out on the leads of the Observatory, under what is left of the stars: he has stuck
  { id: 'v_stars', room: 'observatory_walk', at: [12, 23], duck: 0.24, dim: 0.5, lens: 'man', lamp: [124, -1], mid: 30, script: (K) => { const { S, V, g, wait } = K, st = { then: 'stamp' }; return [
    K.start(14), K.man(56, 'grand'), V('BEHOLD THE HEAVENS, STRAKER! EVERY STAR OF THEM IS MI—', 'stamp', { loud: 1, cut: true, ...st }), K.ice('stamp', 6), K.sound('grind'), wait(50), V('GRIBB? WHY CAN I NOT MOVE?', 'stamp', st), g('IT IS THE COLD, MY LORD. THE SLIDE HAS FROZEN.'), V('WHAT DO I LOOK LIKE?', 'stamp', st), wait(30),
    S('A MAN WHO HAS TRODDEN ON A HEDGEHOG.'), V('THEN LOOK AWAY! LOOK AT THE STARS! THAT IS WHAT THEY ARE FOR!', 'stamp', { ...st, loud: 1 }), wait(70), S('THERE ARE FEWER THAN THERE WERE.'), wait(50), V('…YOU HAVE NOTICED.', 'stamp', { ...st, small: true }), wait(30),
    V('IT TAKES A GREAT DEAL OF LIGHT TO KEEP THE DARK OFF SO MANY PEOPLE. I HAVE HAD TO BORROW.', 'stamp', st), S('FROM THE SKY.'), V('IT WAS NOT USING IT.', 'stamp', st), wait(50), S('AND WHEN IT RUNS OUT?'), wait(70), V('THERE ARE A GREAT MANY STARS, STRAKER.', 'stamp', { ...st, small: true }), wait(24), g('THREE HUNDRED AND SIX, MY LORD.', { small: true }), wait(90),
    V('…PUT IT OUT, GRIBB. MY LEG HURTS.', 'stamp', { ...st, small: true }), K.out(), wait(50),
  ]; } },

  // ---- the first of the Storm Ramparts: he cannot make himself heard
  { id: 'v_storm', room: 'ramparts_7v', at: [53, 15], flat: -1, near: 80, man: -48, lens: 'man', lamp: [150, -1], mid: 40, script: (K) => { const { S, V, g, wait, gust } = K; return [
    K.start(10), gust(), K.man(56, 'grand'), gust(), V('STR— …AT LAST YOU … THE STORM … BONES … YOUR OWN KNEES!', 'grand', { loud: 1 }), S('WHAT?'), gust(), V('I SAID! THE STORM! WILL … AND THEN … ONE TOE AT A TIME!', 'stamp', { loud: 1 }), S('I CANNOT HEAR YOU.'), gust(), V('I SAID…', 'huff', { loud: 1 }), g('TRY SHOUTING, MY LORD.'), V('I AM SHOUTING!', 'stamp', { loud: 2 }), S('WHAT?'), gust(0.36), wait(8),
    V('GRIBB! SAY SOMETHING TO HIM! ANYTHING! NOBODY CAN HEAR US UP HERE!', 'talk', { loud: 1 }), g('LIKE WHAT, MY LORD?'), gust(0.36), V('IT MAKES NO MATTER! WATCH! STRAKER! YOUR SCARF IS VERY NICE! I HAVE ALWAYS THOUGHT SO!', 'grand', { loud: 1 }), S('WHAT?'), gust(0.36), V('YOU SEE? NOTHING! I COULD TELL HIM ABOUT THE BOX!', 'laugh', { loud: 1 }), wait(6), gust(0.36),
    V('I COULD TELL HIM THAT I SLEEP WITH THE CANDLE LIT!', 'grand', { loud: 2 }), gust(0), wait(110, 1), K.pose('idle'), wait(30), K.sound('caw'), wait(40), g('THE WIND HAS DROPPED, MY LORD.', { small: true }), wait(50), V('…HOW MUCH OF THAT DID YOU HEAR?', 'idle', { small: true }), wait(24), S('WHAT?'), wait(20), V('OH, GOOD.', 'sigh', { small: true }), wait(14), K.out(), wait(50),
    S('EVERYBODY SLEEPS WITH THE CANDLE LIT.', { small: true }), wait(24), g('I WILL TELL HIM THAT, SIR.', { small: true }), wait(24),
  ]; } },

  // ---- the first gallery of the Oubliette: the cap is on
  { id: 'v_cap', room: 'oubliette_8j', at: [60, 23], lens: 'man', lamp: [150, -1], mid: 40, script: (K) => { const { S, V, g, wait } = K; return [
    K.start(14), K.cap(), K.burn(1), K.tone('sine', 220, 440, 0.5, 0.1), wait(30), V('LORD STRAKER! BEHOLD ME! FEAST YOUR EYES, WHILE YOU STILL HAVE TWO!', 'talk', { loud: 1 }), wait(24), S('IT IS VERY DARK.'), V('YES! AM I NOT DREADFUL?', 'talk', { loud: 1 }), S('I WILL TAKE YOUR WORD FOR IT.'),
    V('SEE HOW MY SHADOW FALLS UPON YOU! SEE MY HANDS! AND NOW! THE CLOAK!', 'talk', { loud: 1 }), wait(50), V('…I WAS TOLD THAT PEOPLE USUALLY GASP, AT THE CLOAK.', 'talk'), S('GASP.'), V('THANK YOU.', 'talk'), wait(20), g('MY LORD. THE CAP IS ON.'), V('WHAT CAP?', 'talk'), g('THE CAP ON THE LENS, MY LORD.'), wait(50),
    V('…ALL OF IT? THE WHOLE OF THE SPEECH?', 'talk', { small: true }), g('IT WAS A LOVELY SPEECH, MY LORD.'), V('I DID THE THING WITH THE CLOAK.', 'talk', { small: true }), g('I HEARD IT GO ROUND, MY LORD.'), wait(40), K.sound('tick'), K.cap(0), wait(10), K.burn(0), K.man(56, 'idle'), wait(50),
    V('I AM NOT DOING ALL OF IT AGAIN.', 'sigh'), wait(20), S('DO THE CLOAK.'), wait(40), V('…TRULY?', 'idle', { small: true }), S('I HAVE COME ALL THIS WAY.'), wait(24), V('BEHOLD!', 'grand', { loud: 1, then: 'grand' }), K.ice('grand', 40), wait(50), S('GASP.'), wait(50), K.thaw(), K.pose('idle'), wait(20), V('YOU SEE, GRIBB? THAT IS ALL I ASK.', 'aside'), K.out(), wait(30),
  ]; } },

  // ---- behind the Three Heralds: there is nobody left between them, and he does not shout
  { id: 'v_offer', room: 'keep_9m', at: [18, 23], after: 'keep', near: 130, duck: 0.1, lens: 'man', lamp: [212, -1], mid: 66, script: (K) => { const { S, V, g, wait } = K, sat = { then: 'sit' }; return [
    K.start(20), K.seat(), K.man(70, 'sit'), wait(50), V('I AM NOT GOING TO SHOUT.', 'sit_talk', sat), S('THAT WILL BE NEW.'), wait(30), V(allFell(K.save) ? 'THAT WAS THE LAST OF THEM. THERE IS NOTHING BETWEEN US NOW BUT A STAIR.' : 'THOSE WERE MY HERALDS. THERE IS NOBODY LEFT, NOW, TO SAY WHO I AM. THERE IS ONLY A STAIR.', 'sit_talk', sat), wait(40), V('I LOOKED YOU UP AGAIN. YOU BURIED THEM TWICE.', 'sit_talk', sat), wait(70),
    V('I DID NOT KNOW HOW TO DO IT PROPERLY, THEN. I DO NOW.', 'sit_talk', sat), wait(20), V('THEY WOULD BE WARM. THERE WOULD BE NO EARTH ON THEM. THEY WOULD KNOW YOUR NAME.', 'sit_talk', sat), wait(40), V('SAY YES, AND THEY WILL BE AT THE HOUSE BEFORE YOU ARE.', 'sit_talk', { ...sat, small: true }), wait(140, 1),
    S('WOULD THEY KNOW THAT THEY HAD BEEN DEAD?', { small: true }), wait(30), V('…YES.', 'sit_talk', sat), wait(30), S('COULD THEY LEAVE? IF THEY WANTED TO?', { small: true }), wait(30), V('WHY WOULD ANYBODY WANT TO LEAVE?', 'sit_talk', sat), wait(80), S('SHE DID.', { small: true, hold: 70 }), wait(140, 1),
    V('…I WAS BEING KIND.', 'sit_talk', { ...sat, small: true }), S('I KNOW.'), wait(40), S('NO. THANK YOU.'), wait(50), K.seen('r_death') ? V('THAT IS TWO OF YOU, NOW.', 'sit_talk', { ...sat, small: true }) : V('PEOPLE DO NOT SAY THAT TO ME.', 'sit_talk', { ...sat, small: true }), wait(50),
    V('THEN I SHALL HAVE TO KILL YOU.', 'sit_talk', sat), S('I KNOW.'), V('THERE IS A SPEECH.', 'sit_talk', sat), S('I THOUGHT THERE MIGHT BE.'), wait(50), V('I WOULD RATHER NOT, YOU UNDERSTAND. YOU ARE THE ONLY ONE WHO ANSWERS.', 'sit_talk', { ...sat, small: true }), wait(110),
    g('SHALL I PUT IT OUT, MY LORD?', { small: true }), wait(50), V('…IN A MINUTE.', 'sit_talk', { ...sat, small: true }), wait(140, 1), K.out(), wait(30),
  ]; } },

  // ---- by the first font of the Throne Spire: he is practising
  { id: 'v_practice', room: 'spire_9p', at: [22, 23], near: 150, lens: 'man', lamp: [120, -1], mid: 34, script: (K) => { const { S, V, g, wait } = K; return [
    K.start(4), K.man(46, 'idle', { away: 1 }), wait(16), V('…AND THEN I STAND, AND THE LIGHT COMES UP, AND HE SAYS:', 'tell', { away: 1 }), g('"NO, VELSCOUR. PLEASE. NOT THE FACE."'), V('WITH FEELING, GRIBB. HE IS ABOUT TO DIE.', 'huff', { away: 1 }), g('"NO, VELSCOUR. PLEASE. NOT THE FACE."'), V('THAT WAS THE SAME.', 'huff', { away: 1 }), wait(16),
    g('I AM NOT CERTAIN THAT HE WOULD SAY IT, MY LORD.'), V('OF COURSE HE WOULD SAY IT! WHAT ELSE WOULD HE SAY?', 'stamp', { away: 1, loud: 1 }), g('HE WOULD SAY SOMETHING SHORT, MY LORD, AND YOU WOULD GO RED.'), wait(20), S('HE HAS ME VERY WELL.'), wait(50), K.pose('idle'), wait(50),
    V('…HOW LONG HAVE YOU BEEN THERE?', 'idle', { small: true }), S('SINCE THE FACE.'), wait(20), S('DO I WIN?'), wait(24), V('THE ENDING IS NOT FINISHED.', 'huff'), g('WE HAVE TRIED IT FOURTEEN WAYS, SIR. YOU KEEP ON WINNING.'), V('GRIBB!', 'stamp', { loud: 2 }), g('IT IS THE WAY THE PART IS WRITTEN, MY LORD.'), wait(24),
    K.seen('w_box') && [V('AND WHERE IS MY BOX? I CANNOT DO THE LAST PAGE WITHOUT THE BOX!', 'stamp', { loud: 1 }), g('IT HAS BEEN STOLEN, MY LORD.'), V('WHO STEALS A BOX?', 'stamp', { loud: 2 }), S('SOMEBODY WHO KNEW WHAT IT WAS WORTH.'), wait(20)],
    V('COME UP, THEN! COME UP, AND WE SHALL SEE HOW IT ENDS!', 'grand', { loud: 1 }), wait(10), S('GRIBB. HOW DOES IT END?'), wait(40), g('THE SUN COMES UP, SIR. I PUT THAT IN MYSELF.', { small: true }), wait(80), V('…TAKE THAT OUT.', 'idle', { small: true }), wait(30), g('YES, MY LORD.', { small: true }), wait(14), K.out(), wait(60),
  ]; } },

  // ---- the east reading aisle of the Long Library: one game, for everything
  { id: 'v_chess', room: 'stacks_27', at: [18, 23], lens: 'man', lamp: [172, -1], man: -26, duck: 0.26, who: { C: { prop: 'chess_0', at: 24, flip: 1 } }, mid: 36, script: (K) => { const { S, V, g, wait } = K, Z = (t, o = {}) => V(t, 'sit_talk', { then: 'sit', ...o }), set = (n) => [K.swap('C', 'chess_' + n), K.sound('tick')]; return [
    K.start(14), K.seat(), K.man(92, 'sit'), wait(20), Z('SIT, STRAKER. WE SHALL SETTLE THIS LIKE MEN OF INTELLECT. ONE GAME. THE WINNER HAS THE WORLD.'), S('AND THE LOSER?'), Z('THE LOSER PUTS THE PIECES AWAY.'), wait(40), set(1), K.sound('knock'), wait(24), S('I TAKE YOUR PAWN.'), wait(40), set(0), K.sound('bone'), wait(50), S('…IT HAS GOT UP AGAIN.'), wait(10), Z('NOBODY DIES IN MY GAME! IT IS A GREAT IMPROVEMENT!', { loud: 1 }), wait(24),
    S('THEN HOW DOES IT END?'), Z('IT DOES NOT. I HAVE BEEN WINNING THIS ONE SINCE MICHAELMAS.'), S('AGAINST WHOM?'), g('ME, SIR. I KEEP HOPING TO BE TAKEN.'), wait(40), Z('WATCH THE FACE OF A MASTER, STRAKER. YOU WILL NOT EVEN SEE THE BLOW.'), wait(20), set(2), K.sound('knock'), wait(20), S('CHECKMATE.'), wait(110),
    Z('HE WILL GET UP.', { small: true }), wait(120), Z('…GET UP.', { small: true }), wait(110), Z('HE IS THE KING. HE HAS TO GET UP. THEY ALL GET UP.', { small: true }), wait(50), S('PERHAPS HE IS TIRED.', { small: true }), wait(130), Z('PUT IT OUT, GRIBB. HE CHEATS.', { small: true }), K.out(), K.seat(0), wait(60),
    g('SHALL I STAND THE KING UP AGAIN, SIR?', { small: true }), wait(60), S('NO. LET HIM LIE.', { small: true }), wait(50), g('YES, SIR.', { small: true }), wait(50),
  ]; } },

  // ---- the back gallery of the Mirrors: he dares him to strike
  { id: 'v_vases', room: 'mirrors_63', at: [22, 23], lens: 'man', lamp: [200, -1], man: -60, who: { A: { prop: 'vase_a', at: 78 }, B: { prop: 'vase_b', at: 114 }, W: { prop: 'swan', at: 152 } }, mid: 40, script: (K) => { const { S, V, g, wait } = K, smash = (k, p) => [K.swap(k, p), K.sound('clang'), K.noise(0.5, 0.34, 4800, 1800, 1.6, 'highpass'), K.shake(4)]; return [
    K.start(14), K.man(34, 'grand'), V('HERE I STAND, STRAKER! ALONE! UNARMED! STRIKE ME DOWN, IF YOU DARE!', 'grand', { loud: 1 }), S('YOU ARE A LANTERN.'), V('AHA! HE IS AFRAID!', 'laugh', { loud: 1 }), wait(10), V('ONE BLOW! ONE! I DARE YOU!', 'grand', { loud: 1 }), wait(40), S('…ONE BLOW.'), K.step(34), K.face(1), wait(6), K.strike(), smash('A', 'vase_ax'), wait(30), K.step(-44), K.face(1),
    V('HA! NOT A SCRATCH! DO YOU SEE? I CANNOT BE… WHAT WAS THAT NOISE?', 'laugh'), g('THAT WAS THE BLUE VASE, MY LORD.'), wait(40), V('THE BLUE ONE? THAT WAS SIX HUNDRED YEARS OLD!', 'stamp', { loud: 1 }), S('YOU TOLD ME TO STRIKE.'), V('AT ME!', 'stamp', { loud: 1 }), S('I DID.'), wait(20), V('THEN DO IT PROPERLY! STRAIGHT THROUGH THE HEART!', 'grand', { loud: 1 }), wait(20), K.step(70), K.face(1), wait(6), K.strike(), smash('B', 'vase_bx'), wait(16), K.step(96), K.face(1), K.pose('idle', { away: 1 }), wait(34),
    V('…THE ONE WITH THE HORSES?', 'talk', { small: true, away: 1 }), g('YES, MY LORD.'), wait(50), V('I LIKED THE HORSES.', 'sigh', { small: true, away: 1 }), wait(40), V('AGAIN! I DEFY YOU! AGAIN!', 'grand', { loud: 1, away: 1 }), K.step(121), K.face(1), g('MY LORD. THE NEXT ONE IS THE SWAN.'), wait(10), V('STOP!', 'stamp', { loud: 2, away: 1 }), wait(80),
    S('IT LOOKS LIKE A GOOSE.'), wait(60), V('SHE MADE IT. SHE ASKED ME WHAT IT LOOKED LIKE. AND I SAID "A SWAN", STRAIGHT AWAY.', 'tell', { small: true, away: 1 }), wait(120), S('…IT IS THE NECK. I SEE IT NOW.', { small: true }), wait(90), V('YES. IT IS THE NECK.', 'idle', { small: true, away: 1 }), wait(60), K.step(-26), K.face(1), K.pose('idle'), S('I WILL GO ROUND IT.'), wait(40), V('THAT IS STILL TWO VASES, STRAKER.', 'point'), wait(20), K.out(), wait(30),
  ]; } },

  // ---- a quiet room of the Frozen Observatory: he has dropped off
  { id: 'v_sleep', room: 'observatory_7g', at: [24, 23], lens: 'head', lamp: [-134, 1], dim: 1.2, duck: 0.12, mid: 30, script: (K) => { const { S, H, g, wait } = K, low = { small: true }, snore = () => [K.tone('sawtooth', 58, 74, 0.9, 0.09), K.noise(0.9, 0.12, 180, 420, 2, 'bandpass'), wait(62), K.tone('sine', 220, 150, 0.8, 0.03), K.noise(0.8, 0.05, 900, 500, 3, 'bandpass'), wait(58)]; return [
    K.start(10), K.head(26, 'shut'), snore(), S('VELSCOUR.'), g('SHH! SIR! HE IS ASLEEP!', low), snore(), S('THEN WHY IS HE HERE?', low), g('HE WAS PRACTISING HIS STARE, SIR. IT GOT THE BETTER OF HIM.', low), snore(), S('HE SNORES.', low), g('HE WOULD RATHER THAT YOU CALLED IT A GROWL, SIR.', low), wait(40),
    S('WHY DO YOU STAY WITH HIM, GRIBB?', low), wait(60), g('I WAS AFRAID OF THE DARK, SIR. WHEN I WAS SMALL. SO HE LIT A LAMP FOR ME.', low), wait(70), g('…IT IS THIS ONE, SIR.', low), wait(130), H('LISANDRA. THE WINDOW IS OPEN.', 'shut', { small: true, pace: 0.8 }), wait(80), g('HE ALWAYS SAYS THAT, SIR.', low), wait(40), g('I HAVE SHUT IT, MY LORD.', low), wait(70), H('THANK YOU, MY LOVE.', 'shut', { small: true, pace: 0.8 }), wait(140),
    g('I HAVE NEVER LIKED TO CORRECT HIM, SIR.', low), wait(30), S('NO.', low), wait(50), S('I WILL GO QUIETLY.', low), K.step(-66), wait(10), K.topple(), K.sound('clang'), K.shake(2), wait(6), H('WHO GOES THERE!', 'rage', { loud: 2 }), wait(50), S('THE WIND.', low), wait(80), H('…SHUT THE WINDOW, GRIBB.', 'shut', low), g('YES, MY LORD.', low), snore(), K.out(), wait(20),
  ]; } },

  // ---- the lowest gallery of the Oubliette: there is one prisoner
  { id: 'v_goose', room: 'oubliette_8y', at: [54, 23], lens: 'man', glow: 1, lamp: [168, -1], stay: { O: null }, last: { O: { at: 40, face: -1 } }, who: { C: { prop: 'crust', at: -36, up: 29, hide: 1, front: 1 }, D: { prop: 'crust', at: -32, hide: 1, front: 1 }, O: { pics: ['goose_0', 'goose_1'], per: 7, step: 1, turns: 1, at: -230, face: 1, hide: 1 } }, mid: 20, script: (K) => { const { S, V, g, wait } = K, honk = () => [K.pics('O', ['goose_h']), K.tone('sawtooth', 330, 250, 0.2, 0.12), K.tone('square', 495, 370, 0.18, 0.05), wait(22), K.pics('O', ['goose_0', 'goose_1'], 7)]; return [
    K.start(14), K.man(56, 'idle'), V('THIS IS THE DEEPEST CELL IN MY HOUSE, STRAKER. IT WAS DUG FOR ONE PRISONER. THE WORST OF THEM ALL.', 'talk'), S('WHO?'), V('WE DO NOT SAY THE NAME. IT LIKES IT.', 'aside', { small: true }), wait(20), S('WHAT DID IT DO?'), V('IT KNOWS WHAT IT DID!', 'point'), K.walk('O', -92, { pace: 1, face: 1, on: 1 }), wait(30), V('BUT HAVE NO FEAR. THAT DOOR HAS NINE LOCKS. NOTHING ALIVE COULD OPEN IT.', 'grand'), g('THAT IS SO, MY LORD. IT IS OPEN, THOUGH.'), wait(80),
    honk(), wait(20), V('THERE IS NOTHING BEHIND YOU.', 'idle', { small: true }), K.face(-1), wait(40), S('IT IS A GOOSE.'), wait(20), V('THERE IS NO GOOSE!', 'stamp', { loud: 1 }), wait(16), K.face(1), S('IT IS LOOKING AT YOU.'), V('THAT IS HOW IT STARTED LAST TIME!', 'hop', { loud: 2 }), wait(20), K.walk('O', -11, { pace: 0.9, face: 1, on: 1 }), K.go(94, 'idle', { on: 1 }), V('IT IS COMING. GRIBB! IT IS COMING! WHAT DOES IT WANT?', 'huff', { loud: 1 }), g('IT HAS NEVER SAID, MY LORD.'), honk(), wait(10),
    S('IT WANTS BREAD.'), wait(90), V('…WHAT?', 'idle', { small: true }), K.show('C'), K.turn('O', -1), S('HERE. LOOK.'), K.hide('C'), K.show('D', { drop: 30, sound: 'tick' }), wait(44), K.sound('tick'), wait(12), K.sound('tick'), K.hide('D'), wait(40), V('BREAD? IT ONLY WANTED BREAD? I WAS FORTY-THREE! I SPENT THE WHOLE NIGHT UP A TREE!', 'huff', { loud: 1 }), wait(20), g('YOU HAD THE BREAD WITH YOU, MY LORD.'), wait(110),
    V('…GIVE IT SOME FROM ME.', 'sigh', { small: true }), wait(20), K.out(), wait(40), K.show('C'), wait(20), S('THAT ONE IS FROM HIM.', { small: true }), K.hide('C'), K.show('D', { drop: 30, sound: 'tick' }), wait(30), K.sound('tick'), K.hide('D'), wait(30), honk(), wait(40),
  ]; } },
];

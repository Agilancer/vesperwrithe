// THE RIVAL: Lord Peregrine Ormolu, the Duke's son, who has had lessons, and Pomfret, who carries the bag (src/castlescenes.js; the whole tale: docs/CUTSCENES.md).
// What runs through it, and must be kept straight if a line is changed: "they let me win"; "did you see?" / "I saw"; the elbow; "very good, my Lord" (what he has
// been told all his life); the Duke, whom Lord Straker has very likely killed already (save.bosses.dukesrow), and the letter about it; "nobody went ahead".
const NUM = ['NONE', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE', 'TEN'], CASTLE = ['hall', 'cloister', 'undercroft', 'chapel', 'stacks', 'lab', 'aqueduct', 'ossuary', 'armoury'];
const met = (s, seen) => seen('r_met');

export const RIVAL = [
  // ---- the first gallery of the cloister: he is warming up
  { id: 'r_met', room: 'cloister_0', at: [93, 23], who: { O: { f: 'ormolu', at: 4, face: 1 }, P: { f: 'pomfret', at: 44 } }, mid: 6, script: (K) => { const { S, wait } = K, O = K.by('O'), P = K.by('P'), duke = (K.save.bosses || {}).dukesrow; return [
    K.start(10), O('VELSCOUR! TREMBLE! FOR I, LORD PEREGRINE ORMOLU, HAVE COME!', 'boast', { loud: 1 }), P('HE IS ELEVEN FLOORS UP, MY LORD.'), O('I AM WARMING UP, POMFRET.'), P('THERE IS A GENTLEMAN BEHIND YOU, MY LORD.'),
    wait(16), K.turn('O'), wait(18), O('AH. GOOD. SOMEBODY TO TELL.', 'gesture'), O('I HAVE COME TO KILL LORD VELSCOUR.', 'boast'), S('SO HAVE I.'), O('YES. BUT I HAVE HAD LESSONS.'),
    O('ELEVEN MASTERS OF THE SWORD, THE FINEST THAT MONEY COULD FIND! AND I BEAT EVERY ONE OF THEM!', 'gesture'), S('YOU BEAT ELEVEN MASTERS.'), O('THEY LET ME WIN.', 'laugh', { hold: 30 }), wait(34), O('I MEAN: I WON.', 'idle'), P('THEY WERE EXTREMELY WELL PAID, MY LORD.'),
    O('AND THIS IS NOONDAY! WHITE STEEL! AN EMERALD THE SIZE OF AN EGG! THERE IS NOT A FINER SWORD IN THE WORLD!', 'boast', { loud: 1 }), S('HAVE YOU EVER HIT ANYTHING WITH IT?'), wait(16), O('…IT IS FOR BEST.', 'murmur', { small: true }), wait(10),
    S('ORMOLU. LIKE THE DUKE.'), O('MY FATHER! HE PAID FOR ALL OF THIS! DO YOU KNOW HIM?', 'gesture'),
    duke ? [S('…WE MET. IN HIS GARDEN.'), O('DID HE SHOW YOU THE SHEARS?'), wait(20), S('YES.'), P('MY LORD. THE TIME.')] : [S('ONLY TO AVOID.'), O('YES. SO DO I, MOSTLY.', 'murmur', { small: true }), P('MY LORD. THE TIME.')],
    O('QUITE RIGHT! I MEAN TO BE IN THE THRONE ROOM BY SUPPER! COME, POMFRET! THE NUMBER FOUR!', 'boast', { loud: 1 }), P('THE NUMBER FOUR IS FOR STAIRS, MY LORD.'), O('THERE MAY BE STAIRS!'), K.walk('O', 330, { pace: 1.4, face: 1, gone: 1, on: 1 }), wait(60),
    S('HE WILL BE DEAD BY THE SECOND FLOOR.'), wait(20), P('YES, SIR.'), wait(26), P('I HAVE PACKED FOR IT, SIR.', 'bow'), K.walk('P', 330, { pace: 1.5, face: 1, gone: 1, on: 1 }), wait(50),
  ]; } },

  // ---- the relic of the Royal Chapel, behind the Hollow Abbess: he has slain her
  { id: 'r_abbess', room: 'chapel_1q', at: [10, 23], when: met, after: 'chapel', near: 130, who: { O: { f: 'ormolu', at: 2 }, P: { f: 'pomfret', at: 42 } }, mid: 60, script: (K) => { const { S, wait } = K, O = K.by('O'), P = K.by('P'), n = Math.max(2, CASTLE.filter((a) => (K.save.bosses || {})[a]).length); return [
    K.start(12), O('STRAKER! YOU HAVE MISSED IT. SHE IS DEAD.', 'boast'), S('I KNOW.'), O('I FINISHED HER.'), S('I WAS THERE.'), O('I CAME IN AT THE END.', 'murmur'), S('SHE WAS IN THREE PIECES.'), O('AND I SAW TO IT THAT SHE STAYED THAT WAY.', 'boast'),
    wait(16), S('HOW DID YOU GET PAST HER?'), O('BY THE DOOR. WHILE YOU WERE DISTRACTING HER. VERY WELL DONE, BY THE WAY.', 'gesture'), P(`THAT MAKES ${NUM[Math.min(10, n)]}, MY LORD.`), O(`${NUM[Math.min(10, n)]} OF HIS LORDS! SLAIN BY THIS HAND!`, 'boast', { loud: 1 }), S(`WHICH ${NUM[Math.min(10, n)]}?`), wait(12), P('THE ONES THAT YOU DID, SIR.'), wait(20),
    O('DO YOU KNOW WHAT YOUR TROUBLE IS, STRAKER? NOBODY WILL EVER HEAR OF YOU. I HAVE A MAN WRITING A SONG.', 'gesture'), S('TELL HIM TO LEAVE ROOM AT THE END.'), O('FOR WHAT?'), wait(28), S('…APPLAUSE.'), O('HE HAS THOUGHT OF THAT.', 'laugh'), wait(8),
    O('YOU MIGHT CARRY THE BAG, IF YOU WANT TO COME ALONG.'), P('PLEASE, SIR.', null, { small: true }), S('NO.'), O('THEN HERE. A GOLD PIECE. FOR YOUR TROUBLE.', 'gesture'), S('KEEP IT. KEEP TWO. ONE FOR EACH EYE.'), wait(24), O('WHAT DOES THAT MEAN?', 'idle'), P('IT IS A COUNTRY SAYING, MY LORD.'), O('HOW CHARMING. ONWARD!', 'boast', { loud: 1 }),
    K.walk('O', -230, { pace: 1.5, gone: 1, on: 1 }), wait(24), K.walk('P', -230, { pace: 1.6, gone: 1, on: 1 }), wait(40), K.face(-1), wait(50),
  ]; } },

  // ---- the ante-room of the Armoury: he is being beaten by a suit
  { id: 'r_elbow', room: 'armoury_40', at: [20, 23], when: met, who: { O: { f: 'ormolu', at: 10, face: 1, clip: 'idle' }, T: { foe: 'shieldknight', at: 66, safe: 1 }, P: { f: 'pomfret', at: 112 } }, mid: 26, script: (K) => { const { S, wait } = K, O = K.by('O'), P = K.by('P'), duke = (K.save.bosses || {}).dukesrow; return [
    K.start(6), O('HA! AND HA! AND… HA!', 'boast', { loud: 1 }), P('THREE TO NOTHING, MY LORD.'), wait(12), S('TO WHOM?'), P('TO THE SUIT, SIR.'), wait(12), K.turn('O'),
    O('THE NUMBER SEVEN PULLS TO THE LEFT. WHAT DO YOU USE, STRAKER?'), S('WHATEVER IS IN MY HAND.'), O('YES, BUT WHAT IS IT FOR?', 'gesture'), S('HITTING.'), O('…POMFRET, WRITE THAT DOWN.', 'murmur'), wait(24),
    S('KEEP YOUR ELBOW IN.'), O('I BEG YOUR PARDON?', 'idle'), S('YOUR ELBOW. YOU LEAVE IT OUT. SOMEBODY WILL TAKE IT.'), O('ELEVEN MASTERS! AND NOT ONE OF THEM EVER SAID A WORD ABOUT MY ELBOW!', 'gesture'), P('TWO OF THEM DID, MY LORD. YOU HAD THEM SENT AWAY.'), wait(20), O('…DID I?', 'murmur', { small: true }), P('YOU WERE NINE.'), wait(40),
    K.turn('O', 1), wait(24), K.act('O', 'boast'), wait(16), K.sound('clang'), K.shake(3), K.act('T', 'death', { hold: 1 }), wait(26), K.sound('slam'), wait(44), K.turn('O'),
    O('I HIT IT.', 'idle', { small: true }), O('I HIT IT! POMFRET! DID YOU SEE?', 'boast', { loud: 1 }), P('I SAW, MY LORD.'), S('THREE TO ONE.'), wait(20),
    O('NOBODY EVER TELLS ME WHEN I AM DOING IT WRONG.', 'murmur'), S('WHAT DO THEY TELL YOU?'), wait(20), P('VERY GOOD, MY LORD.'), wait(14), O('…THAT.', 'murmur', { small: true }), wait(40),
    O('WELL! ONWARD! WITH MY ELBOW!', 'boast', { loud: 1 }), K.walk('O', 330, { pace: 1.4, face: 1, gone: 1, on: 1 }), wait(56), K.turn('P'),
    P('THE MONEY STOPPED A MONTH AGO, SIR. HIS FATHER IS DEAD. I HAVE THE LETTER ON ME. I CANNOT FIND THE MOMENT.', 'talk'),
    duke ? [wait(20), S('…THAT WAS ME.'), P('YES, SIR. IT IS IN THE LETTER.'), wait(16), P('WAS THERE MUCH OF HIM LEFT, SIR? TO TALK TO?'), S('NO.'), wait(20), P('NO, SIR. THERE NEVER WAS A GREAT DEAL.')] : [S('THEN WHO PAYS YOU?'), wait(16), P('HE SAID THANK YOU TO ME LAST WEEK, SIR. I AM WAITING TO SEE IF IT HAPPENS AGAIN.')],
    K.walk('P', 330, { pace: 1.4, face: 1, gone: 1, on: 1 }), wait(40),
  ]; } },

  // ---- the first room of the Gallery of Mirrors: he meets Lord Velscour, who has never heard of him
  { id: 'r_list', room: 'mirrors_5o', at: [52, 23], when: met, near: 130, lens: 'head', lamp: [-150, 1], who: { P: { f: 'pomfret', at: -104, face: 1 }, O: { f: 'ormolu', at: -16, face: 1 } }, man: -58, mid: 30, script: (K) => { const { S, H, g, wait } = K, O = K.by('O'), P = K.by('P'); return [
    K.start(8), O('AT LAST, A ROOM WITH SOME TASTE. THERE ARE NINE OF ME IN IT.', 'gesture'), wait(10), K.head(34, 'calm'), wait(10),
    H('LORD STRAKER. THE GALLERY OF MIRRORS! WHERE A MAN MUST LOOK AT LAST UPON HIS OWN TRUE… WHO IS THAT?', 'calm'), O('VELSCOUR! TREMBLE! FOR I, LORD PEREGRINE ORMOLU, HAVE—', 'boast', { loud: 1, cut: true }), H('WHO?', 'calm'), O('ORMOLU!', 'idle', { loud: 1 }), wait(14),
    H('GRIBB. IS HE ON THE LIST?', 'calm'), g('WHICH LIST, MY LORD?'), H('THE LIST OF PEOPLE WHO ARE COMING TO KILL ME.', 'hard'), g('THERE IS ONLY ONE NAME ON IT, MY LORD.'), O('THAT WILL BE ME.', 'boast'), g('NO, SIR.'), wait(20),
    O('I AM THE DUKE\'S SON! YOU HAVE HAD MY FATHER FOR DINNER!', 'gesture'), H('…I HAVE HAD SEVERAL OF YOUR FAMILY FOR DINNER.', 'calm'), O('OH? HOW DID YOU FIND THEM?', 'idle'), wait(26), H('DRY.', 'shut'), O('YES. THEY ARE, RATHER.', 'laugh'), wait(20),
    O('ENOUGH! HAVE AT YOU, SIR!', 'boast', { loud: 1 }), K.sound('clang'), K.noise(0.5, 0.3, 5200, 2400, 2, 'highpass'), K.shake(3), wait(34), O('GOT HIM!', 'boast', { loud: 1 }), g('THAT WAS A LOOKING-GLASS, SIR.'), O('…WAS IT AN IMPORTANT ONE?', 'murmur', { small: true }), wait(16),
    H('STRAKER. A WORD.', 'shut', { small: true }), wait(10), H('HE IS NOT GOING TO GET TO ME, IS HE?', 'calm', { small: true }), S('NO.', { small: true }), H('DOES HE KNOW?', 'calm', { small: true }), S('NO.', { small: true }), H('SHOULD ONE OF US SAY SOMETHING?', 'shut', { small: true }),
    S('YOU COULD LET HIM THROUGH.', { small: true }), H('AND IF HE WON?', 'hard', { small: true }), wait(30), S('…FAIR.', { small: true }), wait(8), O('WHAT ARE YOU TWO WHISPERING ABOUT?', 'idle'), S('NOTHING.', { hold: 14 }), H('NOTHING.', 'shut'), wait(16),
    H('GRIBB! PUT THE BOY ON THE LIST.', 'calm'), O('…TRULY?', 'idle', { small: true }), g('AT THE TOP, MY LORD?'), H('SOMEWHERE ON THE LIST, GRIBB.', 'shut'), O('POMFRET! I AM ON THE LIST!', 'boast', { loud: 1 }), P('VERY GOOD, MY LORD.', 'bow'),
    K.walk('O', 380, { pace: 1.5, face: 1, gone: 1, on: 1 }), wait(30), K.walk('P', 380, { pace: 1.6, face: 1, gone: 1, on: 1 }), wait(80),
    H('…I RATHER LIKE HIM.', 'calm', { small: true }), S('SO DO I.', { small: true }), wait(20), H('PITY.', 'shut', { small: true }), wait(14), K.out(), wait(20),
  ]; } },

  // ---- behind the Rampart Wyvern: why it has all been so easy
  { id: 'r_ahead', room: 'ramparts_8i', at: [28, 23], when: met, after: 'ramparts', near: 130, duck: 0.2, who: { X: { foe: 'shieldknight', at: 74, clip: 'death', dead: 1, safe: 1 }, Y: { foe: 'crossbowman', at: 136, clip: 'death', dead: 1, safe: 1, face: 1 }, Z: { foe: 'squire', at: 190, clip: 'death', dead: 1, safe: 1 }, O: { f: 'ormolu', at: 14, face: 1, clip: 'sad' }, P: { f: 'pomfret', at: 100 } }, mid: 50, script: (K) => { const { S, wait } = K, O = K.by('O'), P = K.by('P'), duke = (K.save.bosses || {}).dukesrow; return [
    K.start(40), O('DO YOU KNOW THIS MAN, STRAKER?', 'sad'), S('NO.'), O('HE IS CALLED HOLLIS. HE TAUGHT ME TO LUNGE. I WAS TWELVE.', 'sad'), wait(20), O('THAT IS QUILL. SHE DID FEET. AND THAT IS OLD BERRIN. HE USED TO LET ME WIN.', 'sad'), wait(50),
    S('WHAT ARE THEY DOING UP HERE?'), O('YES. I ASKED POMFRET THAT.', 'murmur'), wait(24), P('THEY WENT AHEAD, SIR. EVERY NIGHT. IT WAS HIS GRACE\'S ORDER. THEY CLEARED THE ROAD FOR HIM.'), wait(30), K.turn('O'),
    O('EVERY ROOM I CAME TO WAS EMPTY. I THOUGHT THEY HAD HEARD THAT I WAS COMING.', 'murmur'), wait(24), S('SOME OF THAT WAS ME.'), O('THANK YOU. THAT DOES NOT HELP.', 'murmur'), wait(40),
    P('THERE IS A LETTER, MY LORD.', 'letter'), wait(70), O('…HE IS DEAD. THIS IS A MONTH OLD.', 'sad'), P('I COULD NOT FIND THE MOMENT.'), O('NO. IT IS NOT MUCH OF A MOMENT.', 'murmur'), wait(40),
    duke ? [O('IT SAYS THAT IT WAS YOU.', 'murmur'), S('IT WAS.'), wait(30), O('WAS HE ALIVE?', 'murmur', { small: true }), S('NOT FOR A LONG TIME.'), wait(40), O('DID HE ASK AFTER ME?', 'murmur', { small: true }), wait(70), S('YES.'), wait(20), O('WHAT DID HE SAY?', 'murmur', { small: true }), wait(30), S('THAT YOU WOULD GO FAR.'), wait(50)]
      : [O('HE DINED HERE, YOU KNOW. HE SAID THE COMPANY WAS EXCELLENT, AND NOT TO ASK ABOUT THE MEAT.', 'murmur'), wait(40)],
    S('GO HOME, ORMOLU.'), O('WITH WHAT? EVERYTHING I EVER WON, SOMEBODY ELSE HAD ALREADY DONE.', 'murmur'), wait(40), O('I SHOULD LIKE TO HAVE DONE ONE THING.', 'sad'), wait(50),
    P('THE NUMBER ONE, MY LORD?'), O('LEAVE THE BAG, POMFRET.', 'idle'), K.walk('O', -300, { pace: 1, gone: 1, on: 1 }), wait(110), K.face(-1), wait(30), K.face(1),
    duke ? [P('DID HE, SIR? ASK AFTER HIM?'), wait(40), S('NO.'), wait(24), P('…THANK YOU, SIR.', 'bow')] : [S('LOOK AFTER HIM.'), P('I ALWAYS HAVE, SIR. THAT IS RATHER WHAT WENT WRONG.', 'bow')], K.walk('P', -300, { pace: 1.4, gone: 1, on: 1 }), wait(60),
  ]; } },

  // ---- the first room of the Keep: he is writing to his mother
  { id: 'r_letter', room: 'keep_93', at: [20, 23], when: met, duck: 0.24, who: { O: { f: 'ormolu', at: 4, clip: 'sit' }, P: { f: 'pomfret', at: 48 } }, mid: 14, script: (K) => { const { S, wait } = K, O = K.by('O'), P = K.by('P'); return [
    K.start(24), O('STRAKER. I HAVE COME ALL THIS WAY BY MYSELF, YOU KNOW. I KILLED A RAT.', 'sittalk'), S('A BIG ONE?'), wait(16), O('…NO.', 'sittalk', { small: true }), O('IT WAS VERY FRIGHTENED. SO WAS I.', 'sittalk'), P('IT WAS A FAIR FIGHT, MY LORD.'), wait(30),
    O('I SENT THE REST OF THEM HOME. THE SMITH. THE BARBER. BOTH OF THE COOKS.', 'sittalk'), S('YOU HAD TWO COOKS?'), O('ONE WAS FOR SAUCES.', 'sittalk'), wait(40),
    O('DOES IT STOP? BEING FRIGHTENED?', 'sittalk'), S('NO.'), O('THEN WHAT DO YOU DO ABOUT IT?', 'sittalk'), wait(16), S('I GO IN ANYWAY. FROM OUTSIDE IT LOOKS THE SAME.'), O('THE SAME AS WHAT?', 'sittalk'), S('AS BEING BRAVE.'), wait(56),
    O('I AM WRITING TO MY MOTHER. HOW DO YOU SPELL VALIANT?', 'sittalk'), S('LEAVE IT OUT. TELL HER YOU ARE EATING PROPERLY.'), wait(12), O('…YES. SHE WOULD LIKE THAT BETTER.', 'sittalk'), wait(40),
    S('YOU COULD WALK BEHIND ME.'), O('YOU KNOW THAT I CANNOT.', 'sittalk'), S('I KNOW.'), wait(26), O('YOU THINK THAT I AM GOING TO DIE.', 'sittalk'), wait(70),
    S('KEEP YOUR ELBOW IN.'), wait(30), O('VERY GOOD, MY LORD.', 'sittalk'), wait(70),
  ]; } },

  // ---- the great stair of the Keep: he has done one thing
  { id: 'r_death', room: 'keep_9e', at: [45, 23], when: met, near: 130, duck: 0.1, lens: 'man', lamp: [168, -1], who: { X: { foe: 'greatknight', at: 122, clip: 'death', dead: 1, safe: 1 }, P: { f: 'pomfret', at: 42, clip: 'kneel' }, O: { f: 'ormolu', at: 4, clip: 'dying' } }, man: -52, mid: 40, script: (K) => { const { S, V, g, wait } = K, O = K.by('O'), P = K.by('P'), elbow = K.seen('r_elbow') || K.seen('r_letter'); return [
    K.start(60), O('STRAKER. DID YOU SEE?', 'dytalk'), wait(50), S('I SAW.'), O('ALL OF IT?', 'dytalk'), S('ALL OF IT.'), wait(30), O('NOBODY WENT AHEAD. I LOOKED. THERE WAS NOBODY THERE BUT HIM.', 'dytalk'), S('THAT WAS YOU.'), wait(16), O('THAT WAS ME.', 'dysmile', { keep: 1 }), wait(30),
    elbow && O('I KEPT MY ELBOW IN.', 'dytalk'), elbow && S('I CAN SEE THAT.'), wait(24), P('YOU WERE MAGNIFICENT, MY LORD.', 'kneel'), O('YOU HAVE TO SAY THAT, POMFRET.', 'dytalk'), wait(20), P('NO, MY LORD. YOU STOPPED PAYING ME A MONTH AGO.', 'kneel'), wait(80),
    K.man(92, 'idle'), wait(30), V('…THE BOY WITH THE SWORDS.', 'idle'), S('NOT NOW.'), V('I CAN KEEP HIM. ONE WORD FROM ME, AND HE GETS UP. HE WOULD NOT EVEN BE COLD.', 'tell'), wait(30), P('LORD STRAKER. SIR. COULD HE?', 'kneel', { small: true }), wait(50),
    S('ASK HIM.'), V('ASK HIM?', 'idle'), S('HE IS JUST THERE.'), wait(40), V('…BOY. WOULD YOU LIKE TO STAY?', 'idle'), wait(50), O('NO, THANK YOU.', 'dytalk'), wait(24), V('NO?', 'idle', { small: true }), O('I HAVE ONLY JUST DONE IT RIGHT. IF I GET UP NOW, I SHALL SPOIL IT.', 'dytalk'), wait(70),
    V('NOBODY HAS EVER SAID NO.', 'idle', { small: true }), S('NOBODY HAS EVER BEEN ASKED.'), wait(90), V('PUT IT OUT, GRIBB.', 'sigh', { small: true }), g('YES, MY LORD.', { small: true }), K.out(), wait(60),
    O('WAS THAT HIM?', 'dytalk'), S('YES.'), O('HE IS SHORTER THAN I EXPECTED.', 'dytalk'), S('IT IS THE LENS.'), wait(50), O('WHEN YOU TELL IT. MAKE THE OTHER FELLOW BIGGER.', 'dytalk'), wait(16), S('HE WAS ENORMOUS.'), wait(20), O('HE WAS. WASN\'T HE?', 'dysmile', { keep: 1, small: true }), wait(50),
    K.act('O', 'still', { hold: 1 }), wait(150, 1), P('VERY GOOD, MY LORD.', 'kneel', { small: true, hold: 90 }), wait(110, 1),
  ]; } },

  // ---- the foot of the Throne Spire: Pomfret is taking him home
  { id: 'r_home', room: 'spire_9n', at: [60, 23], when: (s, seen) => seen('r_death'), duck: 0.24, who: { N: { prop: 'sword', at: 26 }, P: { f: 'pomfret', at: 4 } }, give: (s) => { s.vials = Math.min(99, (s.vials || 0) + 11); }, mid: 6, script: (K) => { const { S, wait } = K, P = K.by('P'); return [
    K.start(20), P('LORD STRAKER. I AM TAKING HIM HOME, SIR. THE ROAD IS CLEAR ALL THE WAY DOWN.', 'talk'), S('WHO CLEARED IT?'), wait(12), P('YOU DID, SIR.'), wait(30),
    S('WILL HE GET UP?'), wait(16), P('NO, SIR. WORD CAME DOWN FROM THE TOP. EVERY OTHER SOUL IN THE CASTLE, BUT NOT THAT ONE.'), wait(20), S('…HE SAID THAT?'), P('A PERSON WITH A LANTERN BROUGHT IT, SIR. IT WAS SIGNED.'), wait(50),
    P('HE LEFT YOU THIS.', 'letter'), wait(56), S('"I OWE YOU FOR ONE ELBOW."'), wait(40), P('AND ALL OF HIS DRAUGHTS, SIR. HE PACKED ELEVEN. HE THOUGHT THAT THEY WERE COLOGNE.', 'talk'), wait(24),
    S('WHAT WILL YOU TELL HIS MOTHER?'), wait(24), P(K.seen('r_letter') ? 'THAT HE WAS EATING PROPERLY.' : 'THAT I SAW IT, SIR. ALL OF IT.'), wait(40), S('YOU ARE LEAVING THE SWORD.'), P('IT WAS FOR BEST, SIR.'), wait(30), P('HE HAS USED IT, NOW.', 'bow'), wait(20),
    K.walk('P', -300, { pace: 1.1, gone: 1, on: 1 }), wait(120), K.face(-1), wait(90),
  ]; } },
];

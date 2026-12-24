// THE RIVAL: Lord Peregrine Ormolu, the Duke's son, who has had lessons, and Pomfret, who carries the bag (src/castlescenes.js; the whole tale: docs/CUTSCENES.md).
// What runs through it, and must be kept straight if a line is changed: "they let me win"; "did you see?" / "I saw"; the elbow; "very good, my Lord" (what he has
// been told all his life); the Duke, whom Lord Straker has very likely killed already (save.bosses.dukesrow; `sc_duke`: he was dead when the letter was written),
// and the letter about it; "nobody went ahead". His sword is out only where he uses it: the `gesture` clip draws it.
const NUM = ['NONE', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE', 'TEN'], CASTLE = ['hall', 'cloister', 'undercroft', 'chapel', 'stacks', 'lab', 'aqueduct', 'ossuary', 'armoury'];
const met = (s, seen) => seen('r_met') && !seen('r_death');   // (once he is dead, what was not played of him is not)

export const RIVAL = [
  // ---- the cloister, under the abbots in their niches, where both ways in from the Grand Entrance come together: he is warming up
  { id: 'r_met', room: 'cloister_3', at: [20, 23], who: { O: { f: 'ormolu', at: 4, face: 1 }, P: { f: 'pomfret', at: 44 } }, mid: 6, script: (K) => { const { S, wait } = K, O = K.by('O'), P = K.by('P'), duke = (K.save.bosses || {}).dukesrow; return [
    K.start(10), O('VELSCOUR! TREMBLE! FOR I, LORD PEREGRINE ORMOLU, HAVE COME!', 'boast', { loud: 1 }), P('HE IS FOURTEEN FLOORS UP, MY LORD.'), O('I AM WARMING UP, POMFRET.'), P('THERE IS A GENTLEMAN BEHIND YOU, MY LORD.'),
    wait(16), K.turn('O'), wait(18), O('AH. GOOD. SOMEBODY TO TELL.'), O('I HAVE COME TO KILL LORD VELSCOUR.', 'boast'), S('SO HAVE I.'), O('YES. BUT I HAVE HAD LESSONS.'),
    O('ELEVEN MASTERS OF THE SWORD, THE FINEST THAT MONEY COULD FIND! AND I BEAT EVERY ONE OF THEM!', 'boast'), S('YOU BEAT ELEVEN MASTERS.'), O('THEY LET ME WIN.', 'laugh', { hold: 30 }), wait(44), P('THEY WERE EXTREMELY WELL PAID, MY LORD.'),
    O('AND THIS IS NOONDAY! WHITE STEEL! AN EMERALD THE SIZE OF AN EGG! THERE IS NOT A FINER SWORD IN THE WORLD!', 'gesture', { loud: 1, lean: 0.04 }), S('HAVE YOU EVER HIT ANYTHING WITH IT?'), wait(16), O('…IT IS FOR BEST.', 'murmur', { small: true }), wait(10),
    S('ORMOLU. LIKE THE DUKE.'), O('MY FATHER! HE PAID FOR ALL OF THIS! DO YOU KNOW HIM?', 'talk'),
    duke ? [S('…WE MET. IN HIS GARDEN.'), O('DID HE SHOW YOU THE SHEARS?'), wait(20), S('YES.')] : [S('ONLY TO AVOID.'), O('YES. SO DO I, MOSTLY.', 'murmur', { small: true })], wait(14),
    O('WELL! ONWARD! POMFRET! THE NUMBER FOUR!', 'boast', { loud: 1 }), P('THE NUMBER FOUR IS FOR STAIRS, MY LORD.'), O('THERE MAY BE STAIRS!'), K.walk('O', 330, { pace: 1.4, face: 1, gone: 1, on: 1 }), wait(60),
    S('HE WILL BE DEAD BY THE SECOND FLOOR.'), wait(20), P('YES, SIR.'), wait(26), P('I HAVE PACKED FOR IT, SIR.', 'bow'), K.walk('P', 330, { pace: 1.5, face: 1, gone: 1, on: 1 }), wait(50),
  ]; } },

  // ---- the relic of the Royal Chapel, behind the Hollow Abbess: he has slain her
  { id: 'r_abbess', room: 'chapel_1q', at: [29, 23], when: met, after: 'chapel', near: 72, who: { O: { f: 'ormolu', at: 8 }, P: { f: 'pomfret', at: 44 } }, mid: 20, script: (K) => { const { S, wait } = K, O = K.by('O'), P = K.by('P'), n = Math.max(2, CASTLE.filter((a) => (K.save.bosses || {})[a]).length); return [
    K.start(12), O('STRAKER! YOU HAVE MISSED IT. SHE IS DEAD.', 'boast'), S('I KNOW.'), O('I FINISHED HER.'), S('I WAS THERE.'), O('I CAME IN AT THE END.', 'murmur'), S('SHE WAS IN THREE PIECES.'), O('AND I SAW TO IT THAT SHE STAYED THAT WAY.', 'boast'),
    wait(16), S('HOW DID YOU GET PAST HER?'), O('BY THE DOOR. WHILE YOU WERE DISTRACTING HER. VERY WELL DONE, BY THE WAY.'), P(`THAT MAKES ${NUM[Math.min(10, n)]}, MY LORD.`), O(`${NUM[Math.min(10, n)]} OF HIS LORDS! SLAIN BY THIS HAND!`, 'boast', { loud: 1 }), S(`WHICH ${NUM[Math.min(10, n)]}?`), wait(12), P('THE ONES THAT YOU DID, SIR.'), wait(20),
    O('DO YOU KNOW WHAT YOUR TROUBLE IS, STRAKER? NOBODY WILL EVER HEAR OF YOU. I HAVE A MAN WRITING A SONG.'), S('TELL HIM TO LEAVE ROOM AT THE END.'), O('FOR WHAT?'), wait(28), S('…APPLAUSE.'), O('HE HAS THOUGHT OF THAT.', 'laugh'), wait(8),
    O('YOU MIGHT CARRY THE BAG, IF YOU WANT TO COME ALONG.'), P('PLEASE, SIR.', null, { small: true }), K.turn('O', 1), O('STAND FURTHER OFF, POMFRET. YOU LOWER THE TONE.'), K.walk('P', 92, { back: 1, pace: 0.8 }), P('VERY GOOD, MY LORD.', null, { small: true }), wait(20), S('NO.'), K.turn('O'), O('THEN HERE. A GOLD PIECE. FOR YOUR TROUBLE.', 'offer', { then: 'offer' }), wait(20), S('KEEP IT. KEEP TWO. ONE FOR EACH EYE.'), wait(24), O('WHAT DOES THAT MEAN?', 'idle', { then: 'idle' }), P('IT IS A COUNTRY SAYING, MY LORD.'), O('HOW CHARMING. ONWARD!', 'boast', { loud: 1 }),
    K.walk('O', -390, { pace: 1.5, gone: 1, on: 1 }), wait(24), K.walk('P', -390, { pace: 1.6, gone: 1, on: 1 }), wait(50), K.face(-1), wait(50),
  ]; } },

  // ---- the ante-room of the Armoury: he is being beaten by a suit
  { id: 'r_elbow', room: 'armoury_40', at: [20, 23], when: met, who: { O: { f: 'ormolu', at: 10, face: 1, clip: 'idle' }, T: { foe: 'shieldknight', at: 68, safe: 1 }, P: { f: 'pomfret', at: 128 } }, man: -72, mid: 26, give: (s) => { if ((s.bosses || {}).dukesrow) s.loreSeen.sc_duke = 1; }, script: (K) => { const { S, wait } = K, O = K.by('O'), P = K.by('P'), duke = (K.save.bosses || {}).dukesrow; return [
    K.start(6), O('HA! AND HA! AND… HA!', 'swing', { loud: 1 }), P('THREE TO NOTHING, MY LORD.'), wait(12), S('TO WHOM?'), P('TO THE SUIT, SIR.'), wait(12), K.turn('O'),
    O('THE NUMBER SEVEN PULLS TO THE LEFT. WHAT DO YOU USE, STRAKER?'), S('WHATEVER IS IN MY HAND.'), O('…POMFRET, WRITE THAT DOWN.', 'murmur'), wait(16),
    S('KEEP YOUR ELBOW IN.'), O('I BEG YOUR PARDON?', 'idle'), S('YOUR ELBOW. YOU LEAVE IT OUT. SOMEBODY WILL TAKE IT.'), O('ELEVEN MASTERS! AND NOT ONE OF THEM EVER SAID A WORD ABOUT MY ELBOW!', 'boast'), P('TWO OF THEM DID, MY LORD. YOU HAD THEM SENT AWAY.'), wait(20), O('…DID I?', 'murmur', { small: true }), P('YOU WERE NINE.'), wait(40),
    K.turn('O', 1), wait(24), K.act('O', 'thrust', { hold: 1 }), wait(18), K.sound('clang'), K.shake(3), K.act('T', 'death', { hold: 1 }), wait(26), K.sound('slam'), wait(44), K.rest('O', 'ready'), wait(20),
    O('I HIT IT.', 'idle', { small: true }), K.walk('O', -36, { pace: 1.6 }), O('I HIT IT! DID YOU SEE? DID YOU—', 'swing', { loud: 1, cut: true, keep: 1 }), K.sound('hit'), K.sound('clang'), K.down(60), O('…OH.', 'idle', { small: true }), P('THREE TO TWO, MY LORD.'), wait(30), S('…KEEP YOUR ELBOW IN.', { small: true }), wait(10), K.up(), wait(20),
    O('NOBODY EVER TELLS ME WHEN I AM DOING IT WRONG.', 'murmur'), S('WHAT DO THEY TELL YOU?'), wait(20), P('VERY GOOD, MY LORD.'), wait(14), O('…THAT.', 'murmur', { small: true }), wait(40),
    O('WELL! ONWARD! WITH MY ELBOW!', 'boast', { loud: 1 }), K.walk('O', 330, { pace: 1.4, face: 1, gone: 1, on: 1 }), wait(56), K.turn('P'),
    P('THE MONEY STOPPED A MONTH AGO, SIR. HIS FATHER IS DEAD. I HAVE THE LETTER ON ME. I CANNOT FIND THE MOMENT.', 'talk'),
    duke ? [wait(20), S('…THAT WAS ME.'), P('YES, SIR. IT IS IN THE LETTER.'), wait(16), P('WAS THERE MUCH OF HIM LEFT, SIR? TO TALK TO?'), S('NO.'), wait(20), P('NO, SIR. THERE NEVER WAS A GREAT DEAL.')] : [S('THEN WHO PAYS YOU?'), wait(16), P('HE SAID THANK YOU TO ME LAST WEEK, SIR. I AM WAITING TO SEE IF IT HAPPENS AGAIN.')],
    K.walk('P', 330, { pace: 1.4, face: 1, gone: 1, on: 1 }), wait(40),
  ]; } },

  // ---- the first room of the Gallery of Mirrors: he meets Lord Velscour, who has never heard of him
  { id: 'r_list', room: 'mirrors_5o', at: [52, 23], when: met, near: 130, lens: 'head', lamp: [-150, 1], who: { X: { prop: 'glass', at: -90, glass: 1 }, Y: { prop: 'glass', at: -28, glass: 1 }, Z: { prop: 'glass', at: 34, glass: 1 }, P: { f: 'pomfret', at: -118, face: 1 }, O: { f: 'ormolu', at: -2, face: 1 } }, man: -60, mid: 30, script: (K) => { const { S, H, g, wait } = K, O = K.by('O'), P = K.by('P'); return [
    K.start(8), O('AT LAST, A ROOM WITH SOME TASTE. I AM IN IT THREE TIMES.', 'idle'), wait(10), K.head(62, 'calm'), wait(10),
    H('LORD STRAKER. THE GALLERY OF MIRRORS! WHERE A MAN MUST LOOK AT LAST UPON HIS OWN TRUE… WHO IS THAT?', 'calm'), O('VELSCOUR! TREMBLE! FOR I, LORD PEREGRINE ORMOLU, HAVE—', 'boast', { loud: 1, cut: true }), H('WHO?', 'calm'), wait(10),
    H('GRIBB. IS HE ON THE LIST?', 'calm'), g('WHICH LIST, MY LORD?'), H('THE LIST OF PEOPLE WHO ARE COMING TO KILL ME.', 'hard'), g('THERE IS ONLY ONE NAME ON IT, MY LORD.'), O('THAT WILL BE ME.', 'boast'), g('NO, SIR.'), wait(20),
    O('I AM THE DUKE\'S SON! YOU HAVE HAD MY FATHER TO DINNER!', 'boast'), H('…THE DUKE. HE BROUGHT HIS OWN CHAIR. HE TOLD ME WHAT IT COST.', 'calm'), O('THAT IS FATHER!', 'laugh'), wait(12),
    O('ENOUGH! HAVE AT YOU, SIR!', 'ready', { loud: 1, then: 'ready' }), K.act('O', 'swing', { then: 'ready' }), wait(15), K.swap('Z', 'glass_x'), K.sound('clang'), K.noise(0.5, 0.3, 5200, 2400, 2, 'highpass'), K.shake(3), wait(34), O('GOT HIM!', 'boast', { loud: 1, then: 'idle' }), g('THAT WAS A LOOKING-GLASS, SIR.'), wait(24),
    H('STRAKER. A WORD.', 'shut', { small: true }), wait(10), H('HE IS NOT GOING TO GET TO ME, IS HE?', 'calm', { small: true }), S('NO.', { small: true }), H('SHOULD ONE OF US SAY SOMETHING?', 'shut', { small: true }),
    S('YOU COULD LET HIM THROUGH.', { small: true }), H('AND IF HE WON?', 'hard', { small: true }), wait(30), S('THEN I COULD GO BACK TO BED.', { small: true }), wait(8), O('WHAT ARE YOU TWO WHISPERING ABOUT?', 'idle'), S('NOTHING.', { hold: 14 }), H('NOTHING.', 'shut'), wait(16),
    H('GRIBB! PUT THE BOY ON THE LIST.', 'calm'), O('…TRULY?', 'idle', { small: true }), g('AT THE TOP, MY LORD?'), H('SOMEWHERE ON THE LIST, GRIBB.', 'shut'), K.turn('O'), O('POMFRET! I AM ON THE LIST!', 'boast', { loud: 1 }), P('VERY GOOD, MY LORD.', 'bow'),
    K.walk('O', 380, { pace: 1.5, face: 1, gone: 1, on: 1 }), wait(20), K.walk('P', 380, { pace: 1.9, face: 1, gone: 1, on: 1 }), wait(56),
    H('…I RATHER LIKE HIM.', 'calm', { small: true }), S('SO DO I.', { small: true }), wait(20), H('PITY.', 'shut', { small: true }), wait(14), K.out(), wait(20),
  ]; } },

  // ---- behind the Rampart Wyvern: why it has all been so easy
  { id: 'r_ahead', room: 'ramparts_8i', at: [28, 23], when: met, after: 'ramparts', near: 130, duck: 0.2, who: { X: { prop: 'hollis', at: 64, flip: 1 }, Y: { prop: 'quill', at: 172, flip: 1 }, Z: { prop: 'berrin', at: 252, flip: 1 }, O: { f: 'ormolu', at: 14, face: 1, clip: 'sad' }, P: { f: 'pomfret', at: 118 } }, mid: 56, script: (K) => { const { S, wait } = K, O = K.by('O'), P = K.by('P'), duke = K.seen('duke'); return [
    K.start(40), O('DO YOU KNOW THIS MAN, STRAKER?', 'sad'), S('NO.'), O('HE IS CALLED HOLLIS. HE TAUGHT ME TO LUNGE. I WAS TWELVE.', 'sad'), wait(20), O('THAT IS QUILL. SHE DID FEET. AND THAT IS OLD BERRIN. HE USED TO LET ME WIN.', 'sad'), wait(50),
    S('WHAT ARE THEY DOING UP HERE?'), O('YES. I ASKED POMFRET THAT.', 'murmur'), wait(24), P('THEY WENT AHEAD, SIR. EVERY NIGHT. IT WAS HIS GRACE\'S ORDER. THEY CLEARED THE ROAD FOR HIM.'), wait(30), K.turn('O'),
    O('EVERY ROOM I CAME TO WAS EMPTY. I THOUGHT THEY HAD HEARD THAT I WAS COMING.', 'murmur'), wait(24), S('SOME OF THAT WAS ME.'), O('THANK YOU. THAT DOES NOT HELP.', 'murmur'), wait(40),
    P('THERE IS A LETTER, MY LORD.', 'letter'), wait(70), K.act('O', 'read', { loop: 1 }), K.rest('P', 'idle'), wait(50), O('…HE IS DEAD. THIS IS A MONTH OLD.', 'readtalk', { then: 'read' }), P('I COULD NOT FIND THE MOMENT.'), O('NO. IT IS NOT MUCH OF A MOMENT.', 'readtalk', { then: 'read' }), wait(40),
    duke ? [O('IT SAYS THAT IT WAS YOU.', 'readtalk', { then: 'sad' }), S('IT WAS.'), wait(30), O('WAS HE ALIVE?', 'murmur', { small: true }), S('NOT FOR A LONG TIME.'), wait(40), O('DID HE ASK AFTER ME?', 'murmur', { small: true }), wait(70), S('YES.'), wait(20), O('WHAT DID HE SAY?', 'murmur', { small: true }), wait(30), S('THAT YOU WOULD GO FAR.'), wait(50)]
      : [O('HE DINED HERE, YOU KNOW. HE SAID THE COMPANY WAS EXCELLENT, AND NOT TO ASK ABOUT THE MEAT.', 'murmur'), wait(40)],
    S('GO HOME, ORMOLU.'), O('WITH WHAT? EVERYTHING I EVER WON, SOMEBODY ELSE HAD ALREADY DONE.', 'murmur'), wait(40), O('I SHOULD LIKE TO HAVE DONE ONE THING.', 'sad'), wait(50),
    P('THE NUMBER ONE, MY LORD?'), O('LEAVE THE BAG, POMFRET.', 'idle'), K.walk('O', -300, { pace: 1, gone: 1, on: 1 }), wait(110), K.face(-1), wait(30), K.face(1),
    duke ? [P('DID HE, SIR? ASK AFTER HIM?'), wait(40), S('NO.'), wait(24), P('…THANK YOU, SIR.', 'bow')] : [S('LOOK AFTER HIM.'), P('I ALWAYS HAVE, SIR. THAT IS RATHER WHAT WENT WRONG.', 'bow')], K.walk('P', -300, { pace: 1.4, gone: 1, on: 1 }), wait(60),
  ]; } },

  // ---- the first room of the Keep: he is writing to his mother
  { id: 'r_letter', room: 'keep_93', at: [20, 23], when: met, duck: 0.24, who: { O: { f: 'ormolu', at: 4, clip: 'sit' }, P: { f: 'pomfret', at: 48 } }, mid: 14, script: (K) => { const { S, wait } = K, O = K.by('O'), P = K.by('P'); return [
    K.start(24), O('STRAKER. I HAVE COME ALL THIS WAY BY MYSELF, YOU KNOW. I KILLED A RAT.', 'sittalk'), S('A BIG ONE?'), wait(16), O('…NO.', 'sittalk', { small: true }), O('IT WAS VERY FRIGHTENED. SO WAS I.', 'sittalk'), P('IT WAS A FAIR FIGHT, MY LORD.'), wait(30),
    O('I SENT THE REST OF THEM HOME. THE SMITH. THE BARBER. BOTH OF THE COOKS.', 'sittalk'), S('YOU HAD TWO COOKS?'), O('ONE WAS FOR SAUCES.', 'sittalk'), wait(40),
    O('DOES IT STOP? BEING FRIGHTENED?', 'sittalk'), S('NO.'), O('THEN WHAT DO YOU DO ABOUT IT?', 'sittalk'), wait(30), S('I GO IN WHILE IT IS STILL TALKING.'), wait(70),
    O('I AM WRITING TO MY MOTHER. HOW DO YOU SPELL VALIANT?', 'sittalk'), S('LEAVE IT OUT. TELL HER YOU ARE EATING PROPERLY.'), wait(12), O('…YES. SHE WOULD LIKE THAT BETTER.', 'sittalk'), wait(40),
    S('YOU COULD WALK BEHIND ME.'), O('YOU KNOW THAT I CANNOT.', 'sittalk'), S('I KNOW.'), wait(26), O('YOU THINK THAT I AM GOING TO DIE.', 'sittalk'), wait(70),
    S('KEEP YOUR ELBOW IN.'), wait(30), O('VERY GOOD, MY LORD.', 'sittalk'), wait(70),
  ]; } },

  // ---- the great stair of the Keep: he has done one thing
  { id: 'r_death', room: 'keep_9e', at: [45, 23], when: met, near: 130, duck: 0.1, lens: 'man', lamp: [268, -1], who: { X: { foe: 'greatknight', at: 146, safe: 1 }, P: { f: 'pomfret', at: -300, face: 1, hide: 1 }, O: { f: 'ormolu', at: 80, face: 1, clip: 'ready' } }, man: -62, mid: 70, script: (K) => { const { S, V, g, wait } = K, O = K.by('O'), P = K.by('P'), elbow = K.seen('r_elbow') || K.seen('r_letter'), alone = K.seen('r_ahead'); return [
    // the one thing he does, shown and not told: the great blow comes down on him, and he goes in under it, in a straight line
    K.start(16), O('STAY THERE, STRAKER. THIS ONE IS MINE.', 'ready', { small: true, lean: 0.88 }), wait(20), K.act('X', 'cleave', { hold: 1 }), K.tone('sawtooth', 90, 60, 0.5, 0.14), wait(11, 1), K.act('O', 'thrust', { hold: 1 }), wait(17, 1), K.sound('swingHeavy'), K.sound('clang'), K.shake(8), wait(22, 1),
    K.act('X', 'death', { hold: 1 }), K.walk('O', 18, { v: 1.3, back: 1, on: 1, then: 'idle' }), wait(30, 1), K.sound('slam'), K.shake(6), ['till', () => K.who('O').to === null, 120], K.act('O', 'fall', { hold: 1, then: 'dying' }), wait(60, 1), K.show('P', { at: -280, clip: 'walk' }), K.walk('P', 58, { pace: 2.6, face: -1, then: 'kneel', on: 1 }), P('MY LORD!', 'walk', { loud: 1 }), ['till', () => K.who('P').to === null, 240], wait(60), K.rest('O', 'dying'),
    O('STRAKER. DID YOU SEE?', 'dytalk'), wait(50), S('I SAW.'), O('ALL OF IT?', 'dytalk'), S('ALL OF IT.'), wait(30), O(alone ? 'NOBODY WENT AHEAD. I LOOKED. THERE WAS NOBODY THERE BUT HIM.' : 'NOBODY HELPED. THERE WAS NOBODY THERE BUT HIM.', 'dytalk'), S('THAT WAS YOU.'), wait(16), O('THAT WAS ME.', 'dysmile', { keep: 1 }), wait(30),
    elbow && O('I KEPT MY ELBOW IN.', 'dytalk'), elbow && S('I CAN SEE THAT.'), wait(24), P('YOU WERE MAGNIFICENT, MY LORD.', 'kneel'), O('YOU HAVE TO SAY THAT, POMFRET.', 'dytalk'), wait(20), P('NO, MY LORD. YOU STOPPED PAYING ME A MONTH AGO.', 'kneel'), wait(80),
    K.man(216, 'idle'), wait(30), V('…THE BOY WITH THE SWORDS.', 'idle'), S('NOT NOW.'), V('I CAN KEEP HIM. ONE WORD FROM ME, AND HE GETS UP. HE WOULD NOT EVEN BE COLD.', 'tell'), wait(30), P('LORD STRAKER. SIR. COULD HE?', 'kneel', { small: true }), wait(50),
    S('ASK HIM.'), V('ASK HIM?', 'idle'), S('HE IS JUST THERE.'), wait(40), V('…BOY. WOULD YOU LIKE TO STAY?', 'idle'), wait(50), O('NO, THANK YOU.', 'dytalk'), wait(24), V('NO?', 'idle', { small: true }), O('I HAVE ONLY JUST DONE IT RIGHT. IF I GET UP NOW, I SHALL SPOIL IT.', 'dytalk'), wait(70),
    V('NOBODY HAS EVER SAID NO.', 'idle', { small: true }), S('NOBODY HAS EVER BEEN ASKED.'), wait(90), V('PUT IT OUT, GRIBB.', 'sigh', { small: true }), g('YES, MY LORD.', { small: true }), K.out(), wait(60),
    O('WAS THAT HIM?', 'dytalk'), S('YES.'), O('HE IS SHORTER THAN I EXPECTED.', 'dytalk'), S('IT IS THE LENS.'), wait(50), O('WHEN YOU TELL IT. MAKE THE OTHER FELLOW BIGGER.', 'dytalk'), wait(16), S('HE WAS ENORMOUS.'), wait(20), O('HE WAS. WASN\'T HE?', 'dysmile', { keep: 1, small: true }), wait(50),
    K.act('O', 'still', { hold: 1 }), wait(130, 1), P('VERY GOOD, MY LORD.', 'kneel', { small: true, hold: 80 }), wait(90, 1),
  ]; } },

  // ---- the foot of the Throne Spire: Pomfret is taking him home
  { id: 'r_home', room: 'spire_9n', at: [60, 23], when: (s, seen) => seen('r_death'), duck: 0.24, who: { N: { prop: 'sword', at: 34 }, B: { prop: 'bier', at: 92, flip: 1 }, P: { f: 'pomfret', at: 2 } }, give: (s, { found }) => { const n = Math.max(s.vials || 0, 9); if (n > (s.vials || 0)) found({ vial: true }); s.vials = n; }, mid: 20, script: (K) => { const { S, wait } = K, P = K.by('P'); return [
    K.start(20), P('LORD STRAKER. I AM TAKING HIM HOME, SIR. THE ROAD IS CLEAR ALL THE WAY DOWN.', 'talk'), S('WHO CLEARED IT?'), wait(12), P('YOU DID, SIR.'), wait(30),
    S('WILL HE GET UP?'), wait(16), P('NO, SIR. AN ORDER CAME DOWN FROM THE TOP. "THE BOY SAID NO. LEAVE HIM BE."'), wait(20), S('…HE SAID THAT?'), P('A PERSON WITH A LANTERN BROUGHT IT, SIR. IT WAS SIGNED.'),
    K.seen('r_list') && [wait(16), P('AND THE LIST. HE THOUGHT HIS LORDSHIP MIGHT LIKE TO HAVE IT.'), wait(20), S('WHERE HAD THEY PUT HIM?'), wait(24), P('AT THE TOP, SIR.')], wait(50),
    P('HE LEFT YOU THIS.', 'letter'), wait(56), S('"I OWE YOU FOR ONE ELBOW."'), wait(40), K.rest('P', 'idle'), P('AND HIS DRAUGHTS, SIR. HE PACKED A DOZEN. HE WORE ONE. HE THOUGHT THAT IT WAS COLOGNE.', 'talk'), wait(24),
    S('WHAT WILL YOU TELL HIS MOTHER?'), wait(24), P(K.seen('r_letter') ? 'THAT HE WAS EATING PROPERLY.' : 'THAT I SAW IT, SIR. ALL OF IT.'), wait(40), P(K.seen('r_elbow') && !K.seen('duke') ? 'HE DID SAY IT AGAIN, SIR. THANK YOU. I THOUGHT THAT YOU WOULD LIKE TO KNOW.' : 'HE THANKED ME ONCE, SIR. I WAS WAITING TO SEE IF IT WOULD HAPPEN AGAIN.'), wait(50), S('YOU ARE LEAVING THE SWORD.'), P('IT WAS FOR BEST, SIR.'), wait(30), P('HE HAS USED IT, NOW.', 'bow'), wait(20),
    K.walk('P', 40, { pace: 1.1, face: -1 }), wait(24), K.sound('grind'), K.walk('P', -300, { v: 0.7, pace: 0.8, gone: 1, on: 1 }), K.walk('B', -248, { v: 0.7, gone: 1, on: 1 }), wait(170), K.face(-1), wait(120),
  ]; } },

  // ---- the long hall of the Armoury: somebody is in the bag
  { id: 'r_robbed', room: 'armoury_43', at: [114, 23], when: (s, seen) => met(s, seen) && seen('w_candles'), who: { P: { f: 'pomfret', at: 10 }, B: { f: 'bettany', at: 44 }, X: { prop: 'stick', hide: 1, front: 1, with: 'B' } }, mid: 10, script: (K) => { const { S, wait } = K, P = K.by('P'), B = K.by('B'); return [
    K.start(16), P('GOOD EVENING, SIR. HIS LORDSHIP HAS GONE AHEAD. HE IS HITTING SOMETHING.'), wait(40), S('POMFRET. THERE IS A WOMAN IN YOUR BAG.'), P('YES, SIR. I DID NOT LIKE TO TURN ROUND. SHE WAS BEING SO QUIET.'), wait(40), B('…YOU KNEW?', 'talk', { small: true }), P('SINCE THE CHAPEL, MISS.'), B('I HAVE SOFT SHOES!', 'talk', { loud: 1 }), P('THEY ARE EXTREMELY SOFT, MISS. IT WAS THE COUNTING OUT LOUD.'), wait(50),
    P('YOU WILL WANT THE NUMBER THREE, MISS. IT IS THE HEAVIEST.'), K.turn('P', 1), wait(16), B('WHAT IS THE NUMBER THREE?'), P('CANDLESTICKS. SOLID SILVER. I HAVE CARRIED THEM FOR FORTY MILES.'), S('WHAT DOES HE WANT WITH CANDLESTICKS?'), P('IN CASE SOMEBODY SHOULD PAINT HIM, SIR.'), wait(70), B('HOLD ON. YOU WANT ME TO ROB YOU.'), P('MY BACK WOULD TAKE IT VERY KINDLY, MISS.'), wait(50),
    B('IT TAKES ALL THE FUN OUT OF IT.'), P('I COULD SHOUT, MISS.'), B('WOULD YOU?', 'talk'), wait(30), P('STOP. THIEF.', null, { small: true }), wait(60), B('NOBODY WILL HAVE HEARD THAT!'), S('I HEARD IT.'), P('THANK YOU, SIR.'), wait(30), K.sound('coin'), K.noise(0.2, 0.1, 3000, 4200, 4, 'bandpass'), K.show('X'), B('THEN NOBODY FOLLOW ME! …OH. OH, THAT IS HEAVY.', 'gesture'), K.walk('B', 330, { pace: 1.3, face: 1, gone: 1, on: 1 }), wait(70),
    K.turn('P'), S('WHAT WILL YOU TELL HIM?'), wait(20), P('THAT WE WERE ROBBED, SIR. BY THIRTY MEN.'), wait(40), P('HE WILL BE SO PLEASED THAT THEY CAME.', 'bow'), K.walk('P', 330, { pace: 1.7, face: 1, gone: 1, on: 1 }), wait(60),
  ]; } },
];

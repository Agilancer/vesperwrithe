// THE OTHERS WHO CAME IN (src/castlescenes.js): a man writing a song, a burglar, a surveyor, a very old knight, a married couple who are lost; and those who live
// here quietly, Master Pell's household. None of them fights. What each is for is in docs/CUTSCENES.md; the household's facts are in src/lore.js (PELL, PLAQUES).
export const PEOPLE = [
  // ---- the long gallery of the cloister: a song is being written about him
  { id: 'w_song', room: 'cloister_a', at: [58, 23], when: (s, seen) => !seen('r_death'), stay: { L: 'CLOISTER. OYSTER. …MOISTER?' }, until: (seen) => seen('r_death'), who: { L: { f: 'lark', at: 6 } }, mid: 4, script: (K) => { const { S, wait } = K, L = K.by('L'); return [
    K.start(8), L('STOP! STAND JUST THERE! IN THAT LIGHT! OH, THAT IS WONDERFUL. THAT IS SO GRIM.', 'gesture'), S('WHO ARE YOU?'), L('CORIN LARK. I MAKE BALLADS. I HAVE FOLLOWED YOU SINCE THE WOODS.'), S('WHY DID YOU NOT HELP?'), L('I WAS WRITING.'), wait(20),
    L('"LORD STRAKER CAME OUT OF THE NIGHT, THE…" I ONLY WANT A RHYME FOR STRAKER. IT IS THAT OR BAKER.'), S('I AM NOT A BAKER.'), L('UNDERTAKER?'), wait(20), S('…THAT ONE IS NEARER.'), wait(10), L('AND WHAT DID YOU SAY WHEN YOU SLEW THE GATEWARDEN? YOUR VERY WORDS.', 'gesture'), wait(16), S('"OW."'), wait(16),
    L('I HAVE PUT: "FOR ALL MEN LIVING, AND THE MORNING LIGHT."'), S('IT WAS A LONG "OW".'), L('THIRTY VERSES SO FAR. DO YOU DIE AT THE END? ONLY IT IS EASIER TO SELL.'), S('I WILL LET YOU KNOW.'), wait(12), L('IF YOU COULD DO IT NEAR A WINDOW.', 'gesture'), wait(20),
  ]; } },

  // ---- the same man, when there is something to sing
  { id: 'w_true', room: 'spire_9q', at: [15, 23], when: (s, seen) => seen('r_death') && seen('w_song'), duck: 0.16, who: { L: { f: 'lark', at: 6 } }, mid: 10, script: (K) => { const { S, wait } = K, L = K.by('L'); return [
    K.start(24), L('LORD ORMOLU HIRED ME, YOU KNOW. FORTY VERSES, IN ADVANCE. HE IS SEVEN FEET TALL IN IT.'), wait(24), L('FOR THE ENDING HE ONLY LEFT ME A NOTE. IT SAYS: "TO FOLLOW."'), wait(60), L('YOU WERE THERE.'), wait(20), S('HE WENT IN ALONE. HE WAS FRIGHTENED. HE KEPT HIS ELBOW IN.'), wait(24),
    L('THAT DOES NOT RHYME WITH ANYTHING.', 'talk', { small: true }), S('IT HAPPENED ANYWAY.'), wait(80), L('HOW BIG WAS THE OTHER FELLOW?'), wait(20), S('ENORMOUS.'), wait(50), ...[[294, 26], [349, 26], [440, 40], [392, 26], [349, 26], [294, 70]].flatMap(([f, n]) => [K.tone('triangle', f, f * 0.995, 1.1, 0.14), K.tone('sine', f / 2, f / 2, 1.3, 0.06), wait(n)]),
    L('I SHALL LEAVE OUT THE SEVEN FEET.'), S('LEAVE THEM IN.'), wait(50),
  ]; } },

  // ---- the Undercroft, by the font: somebody has been getting to the candles first
  { id: 'w_candles', room: 'undercroft_12', at: [36, 23], who: { B: { f: 'bettany', at: 6, face: 1 } }, mid: 4, script: (K) => { const { S, wait } = K, B = K.by('B'); return [
    K.start(6), B('EMPTY. THAT ONE IS EMPTY AS WELL. EVERY CANDLE IN THIS CASTLE, STUFFED WITH MONEY, AND SOME GREAT OAF HAS—', 'talk', { cut: true }), K.turn('B'), wait(30), B('…IT WAS YOU.'), S('WHAT WAS?'), B('YOU HIT THE CANDLES!', 'talk', { loud: 1 }), wait(16), S('…ONLY WHEN I PASS THEM.'), wait(14),
    B('BETTANY LOCKE. BURGLAR. FOUR YEARS I PLANNED THIS HOUSE! I HAVE SOFT SHOES! AND YOU WALK IN AT THE FRONT, SHOUTING!'), S('I DO NOT SHOUT.'), B('THE THINGS YOU HIT SHOUT!', 'talk', { loud: 1 }), wait(14),
    S('WHAT ARE YOU HERE TO STEAL?'), B('THE ONE THING HE CANNOT DO WITHOUT. I SHALL KNOW IT WHEN I SEE IT.'), S('IF IT IS HIS HEART, IT IS IN THE PANTRY.'), wait(20), B('THAT IS A TERRIBLE THING TO SAY ABOUT ANYBODY.'), S('IT IS LABELLED.'), wait(24), B('…WHICH PANTRY?', 'talk', { small: true }), wait(24),
  ]; } },

  // ---- the high end of the Keep: she has stolen it
  { id: 'w_box', room: 'keep_9b', at: [28, 23], when: (s, seen) => seen('w_candles'), give: (s) => { s.gold = (s.gold || 0) + 3000; }, who: { C: { prop: 'footbox', at: 34 }, B: { f: 'bettany', at: 4 } }, mid: 10, script: (K) => { const { S, wait } = K, B = K.by('B'); return [
    K.start(10), B('STRAKER! I HAVE DONE IT! I GOT ALL THE WAY TO THE TOP! I STOOD IN THE THRONE ROOM ITSELF!', 'talk'), S('AND YOU STOLE THE CROWN.'), B('HE WAS WEARING IT.'), S('THE SCEPTRE.'), B('HE WAS ASLEEP ON THAT.'), wait(16), S('WHAT DID YOU STEAL?'), wait(10), B('THIS.', 'talk'), wait(50), S('…THAT IS A BOX.'),
    B('IT WAS STANDING ALL BY ITSELF AT THE FRONT OF THE BALCONY! WITH A LITTLE ROPE ROUND IT! IT MUST BE WORTH A FORTUNE!'), wait(20), S('WAS THERE ANYTHING ON IT?'), B('TWO FOOTPRINTS.'), wait(60), S('…OH, BETTANY.'), wait(12), B('WHAT?', 'talk'), S('HE WILL MIND IT MORE THAN ALL OF HIS LORDS.'), wait(24),
    B('I COULD PUT IT BACK?'), wait(40), S('NO.'), wait(30), B('THEN HERE. HALF. FAIR IS FAIR. YOU DID HIT ALL THE CANDLES.', 'gesture'), K.sound('coin'), wait(20),
  ]; } },

  // ---- the Reading Room: a book is returned, and a word is explained
  { id: 'w_word', room: 'library', at: [19, 20], near: 86, duck: 0.24, give: (s) => { s.loreSeen.met_pell = 1; }, who: { M: { ent: 'npc', as: 'pell', tall: 60 }, I: { f: 'pip', at: 52 }, Q: { prop: 'book', at: -14, up: 26, hide: 1 } }, mid: 14, script: (K) => { const { S, wait } = K, M = K.by('M'), I = K.by('I'); return [
    K.start(10), I('IS IT HIM? MASTER PELL, IS IT HIM? HAVE YOU KILLED ANYBODY FAMOUS?', 'gesture'), M('INDOOR VOICE, PIP.'), K.save.loreSeen && K.save.loreSeen.met_pell ? M('BACK AGAIN. SIT, IF YOU LIKE.') : M('A READER? NO. A WALKER. COME IN, AND MIND THE STACKS. I AM ALDRIC PELL.'), S('I HAVE A BOOK OF YOURS.'), wait(14), K.show('Q'), K.sound('knock'), wait(30), M('GOOD HEAVENS. THIS WENT OUT SIXTY YEARS AGO.'), S('IT WAS IN MY FATHER\'S HOUSE. THERE IS A WORD IN IT I DO NOT KNOW. IT IS IN ALL OF THEM.'), wait(16), M('SHOW ME.'), wait(60),
    M('AH.', null, { small: true }), wait(40), M('THAT IS "DAWN".'), S('I KNOW HOW IT IS SAID. WHAT IS IT?'), wait(40), M('IT IS WHEN THE LIGHT COMES BACK. ALL BY ITSELF. NOBODY HAS TO DO ANYTHING FOR IT.'), wait(30), M('I HAVE NEVER SEEN ONE. I HAVE READ ABOUT IT A GREAT DEAL.'), wait(40), I('WHAT COLOUR IS IT?', 'talk', { small: true }), wait(30),
    M('THE BOOKS DO NOT AGREE, PIP. THAT IS HOW I KNOW THAT IT IS TRUE.'), wait(60), S('WHAT DO I OWE YOU? FOR THE SIXTY YEARS?'), M('NINE GOLD PIECES AND A HALF.'), wait(24), M('BRING ME A DAWN, AND WE SHALL CALL IT EVEN.'), wait(30), I('I WANT ONE AS WELL.', 'talk'), wait(40),
  ]; } },

  // ---- the Laboratory: the man who draws the maps
  { id: 'w_scale', room: 'lab_2i', at: [58, 23], give: (s, { grant }) => { const c = ['aqueduct', 'ossuary', 'armoury', 'conservatory', 'menagerie', 'mirrors', 'foundry'].map((a) => 'chart_' + a).find((q) => !(s.charts || []).includes(q)); if (c) grant(c); else s.gold = (s.gold || 0) + 600; }, stay: { A: 'SIX FEET, LESS A THUMB. STILL. GOOD.' }, who: { A: { f: 'pike', at: 6 } }, mid: 6, script: (K) => { const { S, wait } = K, A = K.by('A'); return [
    K.start(8), A('HOLD STILL. SIX FEET, LESS A THUMB. THANK YOU. ANSGAR PIKE, SURVEYOR. I MEASURE EVERYTHING THAT GOES BY.', 'gesture'), S('YOU DREW THE CHARTS.'), A('ARE THEY A HELP?'), S('THEY SAY THIS CASTLE IS TWO MILES HIGH.'), wait(40), A('…AH. YOU HAVE FOUND THE MISTAKE.', 'talk', { small: true }), wait(16), S('WHAT MISTAKE?'), wait(14), A('IS THERE ANYBODY BEHIND ME?', 'talk', { small: true }), S('NO.'),
    A('I PUT HIS LORDSHIP ON THE FIRST SHEET, FOR THE SCALE. AND HE LOOKED AT WHAT I HAD WRITTEN, AND HE SAID: SEVEN FEET.', 'talk', { small: true }), wait(20), S('AND HE IS NOT SEVEN FEET.'), A('I COULD NOT CHANGE HIM. SO I HAD TO CHANGE THE CASTLE.', 'talk', { small: true }), wait(50),
    S('HOW TALL IS HE, PIKE?'), wait(20), A('I SIGNED A PAPER. I WILL ONLY SAY THAT I DID NOT NEED THE LADDER.'), wait(70), S('…I WAS TOLD THAT IT WAS THE LENS.'), A('HE HAS VERY GOOD POSTURE.'), wait(20), A('HERE. TAKE THIS SHEET. IT IS RIGHT ABOUT EVERYTHING BUT HIM.', 'talk'), wait(16),
  ]; } },

  // ---- the Conservatory, by the font: he is going in at any moment
  { id: 'w_odo', room: 'conservatory_4i', at: [19, 23], stay: { D: 'AT ANY MOMENT.' }, until: (seen) => seen('w_stair'), who: { D: { f: 'odo', at: 6 } }, mid: 6, script: (K) => { const { S, wait } = K, D = K.by('D'); return [
    K.start(10), D('HALT! WHO GOES? FRIEND, OR FIEND?', 'gesture', { loud: 1 }), S('STRAKER.'), D('OH, WELL DONE. SIR ODO. THEY CALL ME THE IMMINENT.'), S('WHY?'), D('I AM JUST ABOUT TO GO IN AND KILL HIM.'), wait(24), S('HOW LONG HAVE YOU BEEN JUST ABOUT TO?'), wait(24), D('THIRTY-ONE YEARS.'), wait(40),
    D('ONE DOES NOT RUSH A THING LIKE THIS. FIRST IT WAS MY KNEE. THEN IT LOOKED LIKE RAIN.'), S('INDOORS?'), D('IT WAS A VERY STRONG LOOK.'), wait(20), S('ARE YOU AFRAID OF HIM?'), wait(40), D('YOUNG MAN, I HAVE STOOD ON THIS SPOT, IN THIS CASTLE, FOR THIRTY-ONE YEARS. WITHOUT ONCE GOING HOME.', 'gesture'), wait(24), D('I SHOULD NOT CALL IT AFRAID.', 'talk', { small: true }), wait(50),
    S('…NO. NOR SHOULD I.'), wait(16), D('YOU GO ON AHEAD. I SHALL BE RIGHT BEHIND YOU.'), S('WHEN?'), D('IMMINENTLY.', 'gesture'), wait(24),
  ]; } },

  // ---- the great stair of the Throne Spire: he has gone in
  { id: 'w_stair', room: 'spire_9v', at: [12, 98], when: (s, seen) => seen('w_odo'), stay: { D: 'NOTHING YET. IT LOOKS LIKE RAIN.' }, last: { D: { face: 1 } }, duck: 0.24, who: { D: { f: 'odo', at: 6 } }, mid: 6, script: (K) => { const { S, wait } = K, D = K.by('D'); return [
    K.start(16), S('SIR ODO.'), D('AH. I THOUGHT YOU MIGHT WANT SOMEBODY RIGHT BEHIND YOU. SO I CAME.'), wait(30), S('ALL THAT WAY? BY YOURSELF?'), D('I WENT VERY SLOWLY. NOBODY SEEMS TO MIND YOU IF YOU GO VERY SLOWLY.'), wait(24), S('THEY WILL ALL GET UP AGAIN, WHEN IT STARTS. THEY WILL COME BY THIS STAIR.'), D('YES. I THOUGHT THAT I WOULD STAND ON IT.', 'gesture'), wait(50),
    S('YOU DO NOT HAVE TO DO THIS.'), D('MY DEAR BOY. STANDING STILL IN ONE PLACE AND NOT GOING HOME? I HAVE BEEN IN TRAINING FOR THIRTY-ONE YEARS.'), wait(60), S('SIR ODO.'), D('YES?'), wait(20), S('THEY WILL HAVE TO CHANGE THE NAME.'), wait(24), D('…DO YOU KNOW, I BELIEVE THEY WILL.', 'talk', { small: true }), K.turn('D', 1), wait(24), D('OFF YOU GO, THEN. IT LOOKS LIKE RAIN.'), wait(50),
  ]; } },

  // ---- the first yard of the Menagerie: they are not lost
  { id: 'w_lost', room: 'menagerie_53', at: [62, 23], who: { H1: { prop: 'hat', at: 61, up: 8, fix: 1 }, R: { f: 'harke', at: 0 }, N: { f: 'nell', at: 44 } }, mid: 14, script: (K) => { const { S, wait } = K, R = K.by('R'), N = K.by('N'); return [
    K.start(4), N('WE ARE LOST.'), R('WE ARE NOT LOST. WE ARE HUNTING.'), N('WE HAVE PASSED THAT CAGE FOUR TIMES, HARKE.', 'gesture'), R('IT MAY BE A DIFFERENT CAGE.'), N('IT IS THE ONE WITH YOUR HAT IN IT.'), wait(24), N('ASK HIM.'), R('I AM NOT ASKING HIM.'), N('THERE IS A MAN STANDING THERE. ASK HIM.', 'gesture'), wait(20), R('…EVENING.', 'talk', { small: true }), S('EVENING.'), wait(20), R('THERE. I ASKED HIM.'), wait(14),
    N('WE ARE MONSTER HUNTERS. IT IS OUR ANNIVERSARY. I SAID: SOMEWHERE WARM. HE SAID: I KNOW A PLACE WITH A LOT OF STONE.'), R('YOU LIKE STONE!', 'gesture'), N('I LIKE A STONE.'), wait(16), S('HOW MANY YEARS?'), R('IN HERE, OR MARRIED?'), S('…EITHER.'), N('TWENTY-SIX. THE FIRST TWENTY WERE OUTSIDE.'), wait(24),
    S('THE WAY OUT IS DOWN, AND WEST.'), N('THANK YOU. DOWN, HARKE.'), R('I WAS GOING TO SAY DOWN.'), N('YOU SAID UP FOR SIX YEARS.'), wait(14), R('THERE IS A CHIMERA THROUGH THERE AS BIG AS A BARN.'), wait(40), N('…IS THERE?', 'talk', { small: true }), R('THREE HEADS. I WAS SAVING IT.'), wait(40), N('OH, HARKE.', 'talk', { small: true }), wait(70),
  ]; } },

  // ---- the wall walk of the Ramparts: the boy with the horn
  { id: 'w_horn', room: 'ramparts_83', at: [20, 23], when: (s, seen) => seen('w_word'), stay: { I: 'PFFF. PFFF. …PARP.' }, last: { I: { face: 1 } }, duck: 0.24, who: { I: { f: 'pip', at: 6, face: 1 } }, mid: 4, script: (K) => { const { S, wait } = K, I = K.by('I'); return [
    K.start(14), S('PIP. DOES MASTER PELL KNOW THAT YOU ARE UP HERE?'), K.turn('I'), wait(16), I('NOBODY LOOKS DOWN AT A BOY. I CAN GO ANYWHERE. I CAME TO SEE BELLMOURN.'), S('CAN YOU?'), I('THERE IS ONE LIGHT. IS THAT IT?'), wait(24), S('THAT IS THE INN.'), wait(50),
    I('I HAVE A HORN BY THE DOOR. ONE BLAST IF THEY COME FOR US. TWO, IF IT IS YOU.'), S('I DID NOT HEAR ANY.'), wait(30), I('…CAN YOU KEEP A SECRET?', 'talk', { small: true }), S('I KNOW FOUR PEOPLE.'), wait(16), I('I CANNOT BLOW IT. IT JUST GOES PFFF.', 'talk', { small: true }), wait(20), I('THEY ALL SLEEP BECAUSE I HAVE THE HORN.', 'talk', { small: true }), wait(70),
    S('SHUT YOUR MOUTH TIGHT. NOW SPIT THROUGH IT.'), I('SPIT?', 'talk'), S('AS IF YOU HATED IT.'), wait(24), K.act('I', 'gesture'), wait(20), K.noise(0.4, 0.16, 900, 500, 1.5, 'bandpass'), wait(40), S('AGAIN.'), wait(16), K.act('I', 'gesture'), wait(14), K.tone('sawtooth', 196, 208, 0.24, 0.07), wait(50), I('IT MADE A NOISE!', 'talk', { loud: 1 }), wait(14),
    S('PRACTISE. QUIETLY. YOU ARE GOING TO WANT IT IN THE MORNING.'), wait(24), I('THERE ISN\'T ANY MORNING.'), wait(40), S('TWO BLASTS, IF IT IS ME.'), wait(70),
  ]; } },

  // ---- the last gallery of the Oubliette: ninety-four keys
  { id: 'w_keys', room: 'oubliette_8u', at: [44, 21], stay: { T: 'NUMBER FORTY-ONE. NO.', X: null, N: null }, last: { X: { prop: 'box_open' }, T: { at: 14, face: 1 } }, who: { N: { prop: 'lantern', at: 26, lit: 1 }, X: { prop: 'box_shut', at: 50 }, T: { f: 'tallis', at: 8, face: 1 } }, mid: 14, script: (K) => { const { S, wait } = K, T = K.by('T'); return [
    K.start(6), T('NINETY-ONE.', 'gesture', { hold: 20 }), K.sound('clank'), wait(16), T('NINETY-TWO.', 'gesture', { hold: 20 }), K.sound('clank'), wait(16), S('WHAT IS IN IT?'), T('SHH. NINETY-THREE.', 'gesture', { hold: 20 }), K.sound('clank'), wait(20), T('NINETY-FOUR.', 'gesture', { hold: 24 }), K.sound('clank'), wait(60), T('THAT IS ALL OF THEM.', 'talk', { small: true }), K.turn('T'), wait(20),
    T('JORY TALLIS. I KEPT THE ARMOURY. NINETY-FOUR LOCKS, NINETY-FOUR KEYS. THIS IS THE NINETY-FIFTH LOCK.'), wait(16), S('MAY I?'), T('YOU HAVE A KEY?'), wait(12), K.walk('T', 78, { pace: 1.2 }), K.step(10), K.face(1), wait(14), K.sound('slam'), K.shake(7), K.swap('X', 'box_open'), wait(12), K.sound('clang'), wait(40), S('NINETY-FIVE.'), wait(50), T('THAT IS NOT HOW A QUARTERMASTER DOES THINGS.'), S('NO.'), wait(20), T('NINE YEARS I HAVE BEEN COMING DOWN HERE.', 'talk', { small: true }), wait(30),
    S('AND WHAT IS IN IT?'), wait(50), T('THE SPARE KEYS.'), wait(60), S('…TO WHAT?'), wait(16), T('I SUPPOSE THAT WE SHALL HAVE TO TRY THEM.'), wait(30),
  ]; } },

  // ---- the lower channel of the Aqueduct: she does not sing
  { id: 'w_sing', room: 'aqueduct_3c', at: [16, 48], stay: { O: 'SHH. THEY ARE ASLEEP.' }, last: { O: { face: 1 } }, flat: -1, near: 200, duck: 0.06, who: { O: { f: 'ondine', at: 10, face: 1 } }, mid: 6, script: (K) => { const { S, wait } = K, O = K.by('O'), hum = (l, v = 0.1) => l.flatMap(([f, n]) => [K.tone('sine', f, f, n / 44, v), K.tone('triangle', f * 2, f * 2, n / 60, v * 0.18), wait(n)]); return [
    ...hum([[294, 34], [349, 34], [392, 50], [349, 30], [330, 34], [294, 70]]), K.start(20), S('I HEARD SOMEBODY SINGING.'), wait(16), K.turn('O'), wait(20), O('NO, YOU DID NOT.'), wait(50), K.seen('w_word') ? [S('YOU ARE ONDINE. PELL SAYS NOT TO ASK YOU ABOUT THE GREAT HALL.'), O('THEN DO NOT ASK ME.')] : [S('WHO ARE YOU?'), O('ONDINE. I USED TO SING, IN THE GREAT HALL.')], wait(60),
    O('I SANG THE GRACE. EVERY NIGHT. "FOR WHAT WE ARE ABOUT TO RECEIVE."'), wait(40), O('AND ONE NIGHT I LOOKED AT THE PLATE.', 'talk', { small: true, hold: 80 }), wait(110), S('WHY DOWN HERE?'), O('THE WATER IS LOUD. NOBODY HEARS. ONLY THEM.'), S('THE DROWNED.'), O('THEY LIE STILL FOR IT. I DO NOT THINK THAT ANYBODY HAS SUNG TO THEM SINCE.'), wait(50),
    S('IS THERE ONE ABOUT THE MORNING?'), wait(60), O('…THERE WAS. MY GRANDMOTHER HAD IT. I HAVE LOST THE SECOND VERSE.'), wait(20), S('HUM IT.'), wait(50), K.turn('O', 1), wait(20), K.act('O', 'gesture'), ...hum([[294, 34], [349, 34], [392, 40], [440, 60], [523, 44], [494, 34], [440, 34], [392, 60], [349, 34], [392, 34], [440, 110]], 0.12), wait(30),
    O('THEY HAVE GONE QUIET.', 'talk', { small: true }), wait(24), S('THEY WANT THE SECOND VERSE.', { small: true }), wait(90),
  ]; } },

  // ---- the long gallery of the Ossuary: he dare not stop
  { id: 'w_verse', room: 'ossuary_3m', at: [66, 23], when: (s, seen) => seen('w_song') && !seen('r_death'), duck: 0.12, who: { L: { f: 'lark', at: 2, face: 1, clip: 'play' }, A: { foe: 'guard', at: 58 }, B: { foe: 'walker', at: 92 }, C: { foe: 'guard', at: 128 } }, mid: 34, script: (K) => { const { S, wait } = K, L = K.by('L'), A = K.by('A'), B = K.by('B'), C = K.by('C'), P = { then: 'play' }, air = (...l) => l.flatMap((f, i) => [K.tone('triangle', f, f * 0.996, 0.5, 0.1), wait(i % 3 === 2 ? 14 : 9)]); return [
    K.start(4), ...air(294, 349, 440, 392, 349, 330), L('"AND HE SMOTE THEM LEFT, AND HE SMOTE THEM RIGHT, AND HE… SMOTE THEM… IN THE MIDDLE…"', 'sing', P), S('LARK. WHAT ARE YOU DOING?'), L('THEY STAND STILL WHILE I PLAY! DO NOT STOP ME! I HAVE BEEN PLAYING SINCE SUPPER!', 'sing', P), S('WHAT HAPPENS IF YOU STOP?'), L('I HAVE NOT LIKED TO FIND OUT!', 'sing', { ...P, loud: 1 }), wait(10), ...air(294, 349, 440),
    L('"HIS LEFT BOOT, IT WAS BROWN AS BROWN. HIS RIGHT BOOT… WAS THE OTHER BOOT…"', 'sing', P), wait(20), B('THAT DOES NOT SCAN.'), L('I KNOW THAT IT DOES NOT SCAN! I RAN OUT AN HOUR AGO! I AM DOWN TO HIS BOOTS!', 'sing', { ...P, loud: 1 }), C('I LIKED THE PART WITH THE HORSE.'), S('I DO NOT HAVE A HORSE.', { small: true }), L('IT IS A BALLAD!', 'sing', { ...P, small: true }), ...air(392, 349, 330), wait(10), S('WHAT DO THEY WANT TO HEAR?'), wait(30), A('THE PART WHERE HE DIES.'), wait(50), L('I HAVE NOT GOT THAT PART YET!', 'sing', P), wait(20),
    B('IS THAT HIM? BEHIND YOU?'), wait(60), S('…NO.'), wait(50), C('HIS LEFT BOOT IS BROWN.'), wait(60), A('SO IS THE OTHER ONE.'), wait(40), K.rest('L', 'idle'), K.tone('sawtooth', 880, 1500, 0.09, 0.12), K.noise(0.1, 0.12, 3200, 5200, 3, 'bandpass'), wait(60), K.turn('L'), L('THAT WAS THE TOP STRING.', 'talk', { small: true }), wait(80), A('…ENCORE.'), wait(30), S('RUN.'), K.walk('L', -360, { pace: 2.6, gone: 1, on: 1 }), wait(24), K.loose('A', 'B', 'C'),
  ]; } },

  // ---- behind the Chimera: they have come for it
  { id: 'w_hunters', room: 'menagerie_5n', at: [27, 23], after: 'menagerie', near: 90, when: (s, seen) => seen('w_lost'), give: (s) => { s.gold = (s.gold || 0) + 1500; }, who: { R: { f: 'harke', at: 8 }, N: { f: 'nell', at: 50 } }, mid: 16, script: (K) => { const { S, wait } = K, R = K.by('R'), N = K.by('N'); return [
    K.start(16), N('IT IS DEAD, HARKE.'), R('I CAN SEE THAT IT IS DEAD.'), N('SOMEBODY HAS BEEN HERE BEFORE US.'), wait(50), R('I WAS SAVING THAT.', 'talk', { small: true }), wait(80), N('WAS IT YOU, SIR?', 'talk', { small: true }), wait(80), S('…NO.'), wait(24), R('NO?', 'talk'), S('IT WAS LIKE THAT WHEN I CAME IN. SOMEBODY HAD BEEN AT IT.'), wait(30), S('WITH AN AXE.'), wait(70), R('…AN AXE?', 'talk'), S('A BIG ONE.'), wait(30),
    R('NELL! THERE WAS SOMETHING THERE IN THE DARK, THIS MORNING! I HIT IT THREE TIMES! I THOUGHT THAT IT WAS THE DOOR!', 'talk', { loud: 1 }), N('IT HAD A HANDLE, HARKE.'), R('ONE OF ITS HEADS MAY HAVE HAD A HANDLE!', 'talk', { loud: 1 }), wait(60), N('…SO IT MAY.', 'talk', { small: true }), wait(50), K.turn('R', 1), wait(16), R('HAPPY ANNIVERSARY, NELL.'), wait(60), R('IT HAS THREE HEADS. WHICH ONE WOULD YOU LIKE?'), wait(30), N('THE GOAT. IT HAS YOUR EYES.', 'talk', { small: true }), wait(80),
    R('I SHALL FETCH THE GOOD SAW!', 'gesture', { loud: 1 }), K.walk('R', -330, { pace: 1.7, gone: 1, on: 1 }), wait(90), N('IT WAS THE DOOR, SIR. I WAS HOLDING THE LAMP.', 'talk', { small: true }), S('I KNOW.'), wait(70), N('HERE. TWENTY-SIX YEARS I HAVE BEEN PUTTING BY FOR SOMEWHERE WARM.', 'gesture'), K.sound('coin'), wait(40), N('I DO NOT THINK THAT WE SHALL NEED IT.', 'talk', { small: true }), wait(50),
  ]; } },

  // ---- a back room of the stacks: there is one place over
  { id: 'w_supper', room: 'stacks_20', at: [22, 48], when: (s, seen) => seen('w_word') && seen('w_sing'), duck: 0.14, give: (s) => { s.hp = Math.max(s.hp, s.hpMax); }, stay: { I: 'YOU CAN HAVE SOME OF MY GERALD.', T: null, O: null, B: null }, who: { I: { f: 'pip', at: 0 }, T: { f: 'tallis', at: 50 }, O: { f: 'ondine', at: 88 }, B: { prop: 'supper', at: 66, front: 1 } }, mid: 30, script: (K) => { const { S, wait } = K, I = K.by('I'), T = K.by('T'), O = K.by('O'); return [
    K.start(10), I('HE CAME! TALLIS, HE CAME! I SAID THAT HE WOULD!', 'gesture', { loud: 1 }), T('LET THE MAN IN AT THE DOOR, PIP.'), S('I ONLY SAW THE LIGHT.'), T('THERE IS TURNIP.'), wait(40), S('THERE ARE THREE OF YOU. THERE ARE FOUR BOWLS.'), T('WE LAY ONE OVER. SOMEBODY IS ALWAYS LATE.'), S('WHO?'), wait(50), T('WE HAVE NOT MET THEM YET.'), wait(80),
    I('ONDINE HAS TO SAY THE GRACE!'), T('PIP.', 'talk', { small: true }), wait(80), O('FOR WHAT WE ARE ABOUT TO…', 'talk', { small: true }), wait(140), O('TALLIS. WHAT IS IT?', 'talk', { small: true }), wait(40), T('IT IS TURNIP, LASS. I GREW IT IN A HELMET. I KNEW IT BY NAME.', 'talk', { small: true }), wait(60), O('…WHAT WAS ITS NAME?', 'talk', { small: true }), wait(50), T('GERALD.', 'talk', { small: true }), wait(90), I('WE ARE EATING GERALD?', 'talk', { loud: 1 }), wait(80),
    O('FOR GERALD. MAY WE BE TRULY THANKFUL.'), wait(100), S('I CANNOT STAY.'), T('NOBODY ASKED YOU TO STAY. ONLY TO SIT.'), wait(120), S('…I MAY BE LATE.', { small: true }), T('THAT IS WHAT IT IS FOR.', 'gesture', { small: true }), K.sound('knock'), wait(110),
  ]; } },
];

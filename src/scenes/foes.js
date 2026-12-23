// THOSE WHO OUGHT TO BE KILLING HIM (src/castlescenes.js): the dead, the made and the small, met before they have remembered that they are to fight. Some of them
// do, when they have finished talking (K.loose); some never will, unless he strikes them. They are the game's own foes: `foe` is a kind of src/foes.js.
export const FOES = [
  // ---- the Undercroft: there is a line
  { id: 'f_queue', room: 'undercroft_q', at: [66, 23], flat: 1, who: { A: { foe: 'walker', at: 2, face: 1 }, B: { foe: 'mourner', at: 52, face: 1 }, C: { foe: 'guard', at: 104, face: 1 }, D: { foe: 'walker', at: 156, face: 1 } }, mid: 30, script: (K) => { const { S, wait } = K, A = K.by('A'), B = K.by('B'), C = K.by('C'); return [
    K.start(20), S('WHAT IS THIS?'), wait(14), K.turn('A'), wait(10), A('IT IS THE END OF THE QUEUE.'), S('FOR WHAT?'), A('SUPPER.'), wait(14), S('IS IT MOVING?'), wait(16), A('IT MOVED ONCE. THERE WAS CHEERING.'), wait(24), S('WHAT ARE THEY SERVING?'), wait(10), K.turn('B'), B('WE ARE HOPING FOR LEGS.'), wait(16), S('I AM ONLY GOING THROUGH THAT DOOR.'), wait(30), K.turn('C'), K.turn('D'), wait(30),
    C('HE WANTS TO GO IN FRONT.'), B('IN FRONT OF US?'), A('THERE ARE PEOPLE HERE WHO DIED WAITING.'), wait(14), S('I AM NOT HERE FOR THE SUPPER.'), B('THAT IS WHAT THEY ALL SAY.'), wait(10), A('LOOK AT HIS LEGS.', null, { small: true }), wait(60), C('…PERHAPS HE IS THE SUPPER.'), wait(40), B('THEN HE CAN CERTAINLY GO IN FRONT.'), wait(24), S('I AM MOSTLY GRISTLE.'), wait(10), K.loose('A', 'B', 'C', 'D'),
  ]; } },

  // ---- the Royal Chapel: they are one short
  { id: 'f_choir', room: 'chapel_1b', at: [25, 48], who: { T: { prop: 'stand', at: -26 }, A: { foe: 'chorister', at: 14 }, B: { foe: 'chorister', at: 48 }, C: { foe: 'chorister', at: 82 } }, mid: 18, script: (K) => { const { S, wait } = K, A = K.by('A'), B = K.by('B'), C = K.by('C'), sing = (...f) => [...['A', 'B', 'C'].map((k) => K.act(k, 'sing')), ...f.map((q) => K.tone('sine', q, q, 1.1, 0.08)), ...f.map((q) => K.tone('triangle', q * 2, q * 2, 0.8, 0.02))]; return [
    K.start(8), ...sing(294, 349, 440), wait(56), A('YOU ARE LATE.'), S('I AM NOT IN THE CHOIR.'), B('THEN WHERE IS THE BASS?'), C('THE BASS WAS KILLED.'), B('AGAIN? WHO BY?'), C('A MAN IN A SCARF.'), wait(70), S('…WHAT IS THE PART?'), wait(16), A('YOU SAY "DOOM". ON THE FOURTH BEAT.'), S('ONCE?'), A('WHEN WE NOD.'), wait(20),
    ...sing(294, 349, 440), wait(40), ...sing(262, 330, 392), wait(40), ...sing(294, 349, 440), wait(46), S('DOOM.', { hold: 20 }), wait(40), B('THAT WAS LOVELY.', null, { small: true }), C('THE LAST ONE NEVER MEANT IT.', null, { small: true }), wait(20), S('IS THERE A SECOND VERSE?'), wait(24), A('YES. IN THE SECOND VERSE WE KILL YOU.'), wait(30), K.loose('A', 'B', 'C'),
  ]; } },

  // ---- the Stacks: it is all being written down
  { id: 'f_scribe', room: 'stacks_1z', at: [20, 23], who: { A: { foe: 'scribe', at: 14 } }, mid: 2, script: (K) => { const { S, wait } = K, A = K.by('A'); return [
    K.start(8), A('"HE CAME IN, DRIPPING."', 'cast'), S('I AM NOT DRIPPING.'), A('"I AM NOT DRIPPING," HE LIED.', 'cast'), wait(16), S('WHAT ARE YOU DOING?'), A('"WHAT ARE YOU DOING?" HE ASKED, STUPIDLY.', 'cast'), S('STUPIDLY?'), wait(8), A('"STUPIDLY?" HE SAID, AND SO SETTLED THE MATTER.', 'cast'), wait(40), S('WHAT HAPPENS NEXT?'), wait(10),
    A('"AND THEN THE SCRIBE STRUCK HIM DEAD, AND IT WAS VERY SAD, AND NOBODY CAME."', 'castWord'), wait(24), S('I HAVE A NOTE ON THE ENDING.'), A('"HE HAD A NOTE," GROANED THE SCRIBE.', 'cast'), wait(10), K.step(-14), K.face(1), wait(8), K.sound('hurt'), K.noise(0.3, 0.3, 4800, 2200, 3, 'bandpass'), wait(10), K.sound('vial'), wait(40), S('"AND THEN THE INK RAN OUT."'), wait(60), A('…"HE SAID, SMUGLY."'), S('WRITE THAT DOWN.'), wait(14), A('WITH WHAT?', 'castWord', { loud: 2 }), K.loose('A'),
  ]; } },

  // ---- the Laboratory: it has only just been made
  { id: 'f_mama', room: 'lab_2d', at: [80, 23], who: { A: { foe: 'homunculus', at: 14 }, B: { foe: 'homunculus', at: 190, hide: 1, name: 'SOMETHING ELSE NEW' }, C: { foe: 'homunculus', at: 230, hide: 1 } }, mid: 8, script: (K) => { const { S, wait } = K, A = K.by('A'), B = K.by('B'); return [
    K.start(20), A('MAMA.'), wait(24), S('NO.'), wait(16), A('MAMA!'), S('I AM NOT YOUR MOTHER.'), wait(30), A('…PAPA?'), S('NO.'), wait(24), A('UNCLE.'), wait(30), S('WHO TAUGHT YOU TO TALK?'), A('VAT.'), wait(40), S('ARE YOU HUNGRY?'), wait(10), A('HUNGRY!'), S('WHAT DO YOU EAT?'), wait(50), A('…MAMA.'), wait(70), S('AH.'), wait(16),
    K.walk('B', 58, { v: 0.8, on: 1 }), K.walk('C', 96, { v: 0.8, on: 1 }), wait(60), B('MAMA?'), wait(20), A('MINE.'), S('THERE IS NOT ENOUGH OF ME TO GO ROUND.'), wait(14), K.loose('A', 'B', 'C'),
  ]; } },

  // ---- the Ossuary: he will not stay up
  { id: 'f_bits', room: 'ossuary_3k', at: [20, 23], who: { A: { foe: 'knitbones', at: 14 } }, mid: 2, script: (K) => { const { S, wait } = K, A = K.by('A'), down = [K.act('A', 'collapse', { then: 'heap' }), K.sound('clank'), wait(10), K.noise(0.2, 0.3, 2400, 900, 4, 'bandpass'), wait(16)], up = [K.act('A', 'knit', { then: 'idle' }), K.noise(0.3, 0.14, 2800, 1600, 5, 'bandpass'), wait(40)]; return [
    K.start(6), A('TREMBLE, FLESH! FOR I AM BONE! I AM THE RATTLE IN THE DARK! I AM DEATH! I AM—', 'claw', { loud: 1, cut: true }), down, wait(60), A('…ONE MOMENT.', null, { small: true }), wait(30), up, A('WHERE WAS I?'), S('DEATH.'), A('I AM DEATH! AND I WILL HAVE YOUR—', 'claw', { loud: 1, cut: true }), down, wait(50), A('IS THERE A KNEE BY YOUR FOOT?', null, { small: true }), wait(12), S('YES.'), A('COULD YOU POSSIBLY…', null, { small: true }), wait(10), K.sound('knock'), wait(24), up,
    A('THANK YOU. …THAT IS NOT MINE.'), S('WHOSE IS IT?'), wait(10), A('IT IS AN OSSUARY. WE ARE ALL BITS OF SOMEBODY. I WAS THREE BROTHERS, I THINK. WE DO NOT AGREE ABOUT THE LEFT ARM.'), wait(40), S('WOULD YOU LIKE TO LIE DOWN?'), wait(60), A('…WE ARE NOT LET.', null, { small: true }), wait(50), S('I COULD ARRANGE IT.'), wait(40), A('ALL THREE?'), S('ALL THREE.'), wait(30), A('THEN YOU HAD BETTER WIN, SIR. THE LEFT ARM IS NOT GOING TO LIKE IT.'), wait(10), K.loose('A'),
  ]; } },

  // ---- the Armoury: six hundred and one suits
  { id: 'f_suit', room: 'armoury_48', at: [75, 23], duck: 0.2, who: { L: { foe: 'hollowplate', at: 74, face: -1, clip: 'wait', safe: 1 }, M: { foe: 'hollowplate', at: 126, clip: 'wait', safe: 1 }, A: { foe: 'hollowplate', at: 22, clip: 'wait', name: 'A SUIT', safe: 1 } }, mid: 20, script: (K) => { const { S, wait } = K, A = K.by('A'), n = { name: 'OSRIC' }; return [
    K.start(30), A('AH-CHOO.', null, { hold: 20 }), wait(30), S('BLESS YOU.'), wait(10), A('THANK YOU. …OH, BLAST.', null, { small: true }), wait(20), S('SUITS DO NOT SNEEZE.'), A('IT IS THE POLISH, SIR.', null, { small: true }), S('WHO ARE YOU?'), A('OSRIC, SIR. THIRD RACK. I AM ON INSPECTION. I AM NOT TO MOVE UNTIL MORNING.', null, n), wait(50), S('UNTIL MORNING.'), A('IT CANNOT BE LONG NOW, SIR. WE FELL IN AT MIDNIGHT.', null, n), wait(70),
    S('OSRIC. WHO WAS KING, AT MIDNIGHT?'), A('OLD KING HALE, SIR. LONG MAY HE LIVE.', null, n), wait(100), A('WHAT TIME IS IT NOW, SIR?', null, n), wait(20), S('MIDNIGHT.'), wait(24), A('STILL? …IT FEELS LATER.', null, { ...n, small: true }), wait(70), S('LIFT YOUR VISOR.'), wait(14), K.sound('creak'), wait(60), A('IS THERE SOMETHING ON MY FACE, SIR?', null, n), wait(120, 1), S('NO.', { small: true }), wait(80),
    A('…OH.', null, { ...n, small: true }), wait(50), A('I DID WONDER, WHEN I STOPPED BEING HUNGRY.', null, { ...n, small: true }), wait(90), S('STAND DOWN, OSRIC. THE INSPECTION IS OVER.'), wait(24), A('DID WE PASS, SIR?', null, n), wait(30), S('BEST I EVER SAW.'), wait(40), A('THANK YOU, SIR. I BELIEVE I SHALL SIT DOWN.', null, n), wait(24), K.act('A', 'death', { hold: 1 }), wait(20), K.sound('clang'), wait(16), K.sound('clank'), wait(120, 1),
  ]; } },

  // ---- the Menagerie: whose bowl it is
  { id: 'f_bowl', room: 'menagerie_56', at: [52, 23], stay: { W: null, A: null }, last: { A: { at: 8 } }, flat: 1, duck: 0.24, who: { W: { prop: 'bowl', at: -18 }, A: { foe: 'hound', at: 26, safe: 1 }, B: { foe: 'hound', at: 370, hide: 1 }, C: { foe: 'hound', at: 412, hide: 1 } }, mid: 10, script: (K) => { const { S, wait } = K; return [
    K.start(40), S('IT SAYS "BISCUIT".'), wait(70), S('YOU ARE BISCUIT?'), wait(16), K.act('A', 'land'), K.tone('sine', 420, 660, 0.12, 0.08), wait(50), S('HE HAS NOT FED YOU, HAS HE?'), wait(16), K.tone('sine', 700, 380, 0.5, 0.07), wait(70), S('I HAVE HALF A PIE.'), wait(16), K.walk('A', 0, { v: 1.4, gait: 'run', then: 'idle' }), K.sound('gore'), wait(30), S('…I HAD HALF A PIE.'), wait(40),
    K.walk('B', 130, { v: 1.6, on: 1 }), K.walk('C', 174, { v: 1.6, on: 1 }), K.tone('sawtooth', 70, 55, 1.2, 0.12), wait(90), S('IT WAS A SMALL PIE.'), wait(30), K.turn('A', 1), K.tone('sawtooth', 62, 48, 1.4, 0.2), K.shake(2), wait(80), K.act('A', 'attack'), K.tone('sawtooth', 150, 70, 0.3, 0.26), K.noise(0.25, 0.3, 700, 300, 1.5, 'bandpass'), wait(24), K.tone('sine', 900, 500, 0.3, 0.06), K.walk('B', 400, { v: 2.2, gait: 'run', face: 1, gone: 1, on: 1 }), K.walk('C', 420, { v: 2.2, gait: 'run', face: 1, gone: 1, on: 1 }), wait(70),
    K.turn('A'), wait(40), S('GOOD BOY, BISCUIT.'), wait(20), K.tone('sine', 420, 700, 0.12, 0.08), wait(60),
  ]; } },

  // ---- the Gallery of Mirrors: he is given tea
  { id: 'f_tea', room: 'mirrors_64', at: [20, 23], who: { T: { prop: 'tea', at: 14 }, A: { foe: 'doll', at: 50, name: 'THE ELDER DOLL' }, B: { foe: 'doll', at: 88, name: 'THE YOUNGER DOLL' } }, man: -34, mid: 14, script: (K) => { const { S, wait } = K, A = K.by('A'), B = K.by('B'); return [
    K.start(20), A('YOU ARE LATE. SIT.'), S('THERE IS NO CHAIR.'), A('THERE IS NO TEA, EITHER. IT IS CALLED MANNERS.'), wait(16), B('ONE LUMP, OR TWO?'), S('OF WHAT?'), B('WE DO NOT ASK.'), wait(24), A('NOW WE SPEAK OF THE WEATHER.'), S('IT IS DARK.'), wait(20), B('HE IS VERY GOOD AT THIS.', null, { small: true }), wait(16), S('WHERE IS YOUR OTHER GUEST?'), A('WHAT OTHER GUEST?'), S('THERE ARE THREE CUPS.'), wait(40),
    B('HE WAS RUDE.'), A('HE SCREAMED.'), B('AT THE TABLE.'), wait(30), S('AND WHERE IS HE NOW?'), wait(16), A('HE HAD TWO LUMPS.'), wait(70), A('NOW WE PLAY.'), S('PLAY WHAT?'), B('WHOEVER STOPS SMILING FIRST IS THE PUDDING.'), wait(24), S('YOUR FACES ARE PAINTED ON.'), A('YES. WE HAVE NEVER LOST.'), wait(50), B('…SISTER. HE HAS NOT SMILED ONCE.', null, { small: true }), wait(16), S('NO.'), wait(16), A('PUDDING.', null, { hold: 20 }), K.loose('A', 'B'),
  ]; } },

  // ---- the Foundry: they are not working
  { id: 'f_break', room: 'foundry_6g', at: [34, 23], who: { A: { foe: 'gremlin', at: 14 }, B: { foe: 'imp', at: 54, up: 26 }, C: { foe: 'gremlin', at: 88, name: 'THE OTHER ONE' } }, mid: 14, script: (K) => { const { S, wait } = K, A = K.by('A'), B = K.by('B'), C = K.by('C'); return [
    K.start(10), A('WE ARE ON OUR BREAK.'), wait(20), S('…ALL RIGHT.'), wait(12), S('WHAT DO YOU DO WHEN YOU ARE NOT?'), B('WE KILL INTRUDERS.'), S('I AM AN INTRUDER.'), A('WE CAN SEE THAT. COME BACK AFTER.'), wait(20), S('WHEN DOES IT END?'), A('WHEN THE WHISTLE GOES.'), S('WHO BLOWS THE WHISTLE?'), A('HIM.'), wait(10), C('I AM ON MY BREAK.'), wait(50),
    S('THEN I WILL LEAVE YOU TO IT.'), A('VERY DECENT OF YOU.'), wait(16), K.step(-66), wait(6), K.sound('clang'), wait(12), K.noise(1.6, 0.34, 2600, 3400, 9, 'bandpass'), K.tone('square', 1480, 1560, 1.4, 0.1), K.tone('square', 1860, 1960, 1.4, 0.07), K.shake(5), K.down(70), wait(10),
    B('…WHAT DID YOU LEAN ON?'), wait(20), K.up(), K.face(1), wait(20), S('NOTHING.'), wait(40), A('RIGHT, LADS.', null, { hold: 24 }), K.loose('A', 'B', 'C'),
  ]; } },

  // ---- the Clockwork Tower: a sentry with a list
  { id: 'f_sentry', room: 'clock_6x', at: [58, 23], stay: { A: 'HALT. WHO GOES— PASS, MY LORD.' }, last: { A: { at: 60 } }, who: { A: { foe: 'clocksoldier', at: 20, safe: 1 } }, mid: 2, script: (K) => { const { S, wait } = K, A = K.by('A'), halt = () => [K.sound('clockA'), A('HALT. WHO GOES THERE?')]; return [
    K.start(6), halt(), S('STRAKER.'), wait(16), K.sound('tick'), A('STRAKER IS TO BE KILLED ON SIGHT. ON… SIII…', 'aim'), wait(6), K.tone('square', 220, 60, 0.7, 0.05), wait(90), S('…DO YOU WANT WINDING?'), wait(50), K.step(-14), K.face(1), wait(12), K.act('A', 'wind'), K.sound('chainrun'), wait(60), K.sound('clockA'), wait(20), A('THANK YOU. HALT. WHO GOES THERE?'), wait(60),
    S('LORD VELSCOUR.'), wait(24), K.sound('tick'), wait(8), K.sound('tick'), wait(20), A('LORD VELSCOUR MAY PASS. HEIGHT, PLEASE.'), wait(80), S('…ABOUT SO.'), wait(60), K.sound('tick'), wait(30), K.sound('clockA'), wait(20), A('PASS, MY LORD.'), K.walk('A', 60, { v: 0.6, back: 1, then: 'idle', on: 1 }), wait(60),
  ]; } },

  // ---- the Observatory: he is waiting for the sun
  { id: 'f_sum', room: 'observatory_7o', at: [24, 23], stay: { A: 'ELEVEN MINUTES PAST SIX.' }, last: { A: { face: 1 } }, duck: 0.2, who: { A: { foe: 'rimescholar', at: 14, face: 1, safe: 1 } }, mid: 2, script: (K) => { const { S, wait } = K, A = K.by('A'); return [
    K.start(14), A('HUSH. IT IS NEARLY TIME.'), S('FOR WHAT?'), A('THE SUN RISES AT ELEVEN MINUTES PAST SIX. I WORKED IT OUT MYSELF. THERE IS NOTHING LEFT TO DO NOW BUT WATCH.'), wait(80), S('HOW MANY TIMES HAVE YOU WATCHED?'), K.turn('A'), wait(14), A('SEVENTY-THREE THOUSAND, ONE HUNDRED AND FOUR.'), wait(40), S('AND WHEN IT DOES NOT COME?'), wait(24), A('I CHECK THE SUM.'), wait(50),
    A('THE SUM IS PERFECT. I HAVE BEEN OVER IT AND OVER IT. SO IT MUST BE THE SUN THAT IS WRONG.'), wait(50), S('SOMEBODY PUT IT OUT.'), wait(80), A('…THEN IT IS NOT LATE?', null, { small: true }), S('NO. IT IS NOT LATE.'), wait(60), A('OH, I AM SO GLAD. IT WAS ALWAYS SUCH A PUNCTUAL THING.', null, { small: true }), wait(50), S('KEEP THE SUM. I WILL SEE ABOUT THE SUN.'), wait(20), A('ELEVEN MINUTES PAST SIX.'), S('I WILL TELL IT.'), K.turn('A', 1), wait(80),
  ]; } },

  // ---- the Oubliette: there is a form
  { id: 'f_form', room: 'oubliette_8m', at: [20, 23], stay: { T: null, A: 'MIND THE STEP, SIR.' }, who: { T: { prop: 'papers', at: 6, front: 1 }, A: { foe: 'turnkey', at: 42, safe: 1 } }, man: -48, mid: 6, script: (K) => { const { S, wait } = K, A = K.by('A'); return [
    K.start(20), A('NAME?'), S('STRAKER.'), A('CRIME?'), S('NOT YET.'), wait(10), A('I SHALL PUT "PENDING". LENGTH OF STAY?'), S('ABOUT A MINUTE.'), A('WE DO NOT DO A MINUTE. WE DO "FOR EVER", OR THERE IS "FOR EVER, WITH A WINDOW".'), S('WHAT IS THE VIEW?'), A('THE OTHER ONES.'), wait(24), A('NEXT OF KIN?'), wait(110), S('NONE.', { small: true }), wait(50), A('NONE NOW, OR NONE EVER? IT IS TWO DIFFERENT BOXES.'), wait(80), S('NONE TWICE.', { small: true }), wait(100),
    A('…I SHALL LEAVE THAT ONE BLANK, SIR.', null, { small: true }), wait(50), A('IN THE EVENT OF YOUR ESCAPE, WHO SHOULD BE TOLD?'), S('YOU.'), A('SIGN HERE. AND THERE. AND I SIGN THERE.'), wait(16), K.noise(0.3, 0.08, 3600, 2600, 4, 'bandpass'), wait(40), A('AND THAT IS ALL IN ORDER. "THE BEARER MAY GO WHEREVER HE LIKES."'), wait(60), A('…THAT WAS NOT THERE BEFORE.'), S('IT IS SIGNED.'), A('BY WHOM?'), wait(12), S('BY YOU.'), wait(60), A('SO IT IS. WELL, THEN. MIND THE STEP, SIR.'), wait(24),
  ]; } },

  // ---- the Keep: he is announced
  { id: 'f_caller', room: 'keep_95', at: [46, 23], who: { T: { prop: 'tube', at: 92, flip: -1 }, A: { foe: 'footman', at: 14 }, X: { prop: null, at: 74, as: 'gribb', tall: 44 }, Y: { prop: null, at: 74, as: 'velscour', tall: 44 } }, mid: 16, script: (K) => { const { S, wait } = K, A = K.by('A'), X = K.by('X'), Y = K.by('Y'); return [
    K.start(16), A('GOOD EVENING, SIR. WHOM SHALL I SAY IS CALLING?'), S('STRAKER.'), A('AND WHAT IS IT CONCERNING?'), S('I HAVE COME TO KILL HIM.'), A('IS HE EXPECTING YOU?'), S('I SHOULD THINK SO.'), wait(10), A('ONE MOMENT, SIR. I SHALL TRY THE TUBE.'), K.walk('A', 48, { v: 0.7, face: 1 }), wait(10), A('LORD STRAKER, MY LORD. TO KILL YOU.'), wait(50), K.sound('knock'), wait(16), X('HE SAYS THAT HE IS OUT!', null, { small: true }), wait(20), K.turn('A'), A('HIS LORDSHIP IS OUT, SIR.'), wait(16), S('I CAN HEAR HIM.'), A('I AM SURE THAT YOU CANNOT, SIR.'), wait(10),
    Y('TELL HIM THAT I AM VERY TALL, AND THAT I AM OUT!', null, { loud: 1 }), wait(40), A('HIS LORDSHIP IS VERY TALL, SIR.'), S('AND OUT.'), A('AND OUT.'), wait(30), S('THEN I WILL GO UP AND WAIT.'), wait(20), A('THERE IS A SMALL MATTER OF THE CARPET, SIR. HE WOULD LIKE YOU TO BE KILLED ON THIS SIDE OF IT.'), wait(20), S('WHAT DID IT COST?'), A('MORE THAN YOU, SIR.', null, { hold: 30 }), K.loose('A'),
  ]; } },

  // ---- the Throne Spire: the last two
  { id: 'f_last', room: 'spire_9x', at: [84, 23], duck: 0.24, stay: { A: 'WE ARE STILL LOOKING THE OTHER WAY, SIR.', B: null }, last: { A: { face: 1 }, B: { face: 1 } }, who: { A: { foe: 'shieldknight', at: 34, safe: 1 }, B: { foe: 'halberdier', at: 92, safe: 1 } }, mid: 20, script: (K) => { const { S, wait } = K, A = K.by('A'), B = K.by('B'); return [
    K.start(14), wait(20), B('…IT IS HIM.', null, { small: true }), A('SAY IT, THEN.', null, { small: true }), B('YOU SAY IT.', null, { small: true }), wait(10), A('HALT?'), wait(16), S('NO.'), wait(20), A('HE SAID NO.', null, { small: true }), B('I HEARD.', null, { small: true }), wait(24), B('HOW MANY OF US HAVE YOU KILLED? BETWEEN HERE AND THE GATE?'), wait(40), S('ALL THE ONES WHO DID NOT ASK.'), wait(60),
    B('NOBODY HAS EVER GOT THIS FAR. WE DO NOT KNOW WHAT COMES NEXT.'), S('YOU COULD LOOK OVER THERE FOR A MINUTE.'), wait(40), A('…HE WOULD KNOW. THERE IS NOT A MARK ON US.'), wait(16), B('COULD YOU HIT HIM? NOT HARD. FOR THE LOOK OF IT.'), wait(20), K.step(-6), K.face(1), wait(8), K.sound('clang'), K.shake(5), K.act('A', 'hurt'), wait(40), A('OW!', null, { loud: 1, hold: 16 }), K.step(-40), K.face(1), S('IT LOOKS VERY GOOD.'), wait(20), B('THERE WERE NINE OF HIM.'), A('TEN.'), wait(50),
    B('SIR? WHEN IT IS DONE. DO WE JUST… STOP?', null, { small: true }), wait(70), S('YES.'), wait(80), A('OH, GOOD.', null, { small: true }), wait(30), K.turn('A', 1), K.turn('B', 1), wait(80),
  ]; } },
];

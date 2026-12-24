// THE LORDS WHO WILL TALK FIRST (src/castlescenes.js, `lord: 1`): Caldris on the bank at Phobos, and seven more who, for once, are asked something before they are fought.
// Each stays asleep, or shut, or kneeling, as his own fight leaves him, till it is over; then he wakes as he always does, and nothing of the fight is changed. Once a
// journey each: he who comes back after dying is not talked to again. Walk past one, or strike him, and there is only the fight. The Capstan Bull says nothing, ever.
export const LORDS = [
  // ---- the bank of the moat before Phobos: he has sworn that the drawbridge will never fall
  { id: 'l_caldris', room: 'phobos_gate', at: [45, 21], flat: 1, near: 104, man: -94, who: { D: { lord: 1, tall: 80 } }, mid: 20, script: (K) => { const { S, wait } = K, D = K.by('D'); return [
    K.start(24), D('THAT IS FAR ENOUGH.'), S('WHO SAYS SO?'), K.view(196), D('CALDRIS. THE RED VOW. I SWORE THAT THIS BRIDGE WOULD NEVER FALL. ON MY SWORD, IN FRONT OF EVERYBODY.'), wait(30), K.view(20), wait(40), S('IT IS A DRAWBRIDGE.'), D('IT IS.'), S('FALLING IS HOW IT WORKS.'), wait(70), D('…IT WAS A VERY STIRRING SPEECH. NOBODY LIKED TO SAY.', null, { small: true }), wait(20),
    S('SO IT HAS BEEN UP EVER SINCE.'), D('MY SUPPER WAS ON THE OTHER SIDE.'), wait(30), S('WHAT IF SOMEBODY HAS TO CROSS?'), D('THEY MAY SWIM.'), S('WHAT IS IN THE MOAT?'), D('THE ONES WHO SWAM.'), wait(40),
    S('WHY ARE YOU KNEELING?'), D('I SWORE NOT TO RISE UNTIL AN ENEMY CAME.'), S('AND NOBODY CAME.'), D('EVERYBODY CAME. I GET UP. I KILL THEM. THEN I HAVE TO KNEEL DOWN AGAIN.'), wait(16), D('IT IS NOT THE KILLING THAT WEARS A MAN OUT. IT IS THE KNEES.'), wait(40),
    S('YOU COULD STAY UP. THERE IS NOBODY LEFT WHO HEARD YOU SWEAR.'), wait(80), D('…I HEARD IT.', null, { small: true }), wait(50), S('THEN IT COUNTS.'), wait(30),
    D('YOU UNDERSTAND. STAND READY, SIR! FOR NOW I SHALL RISE UP, AND STRIKE YOU DEAD!', null, { loud: 1 }), wait(24), K.sound('clang'), K.shake(3), K.shiver('D', 20), wait(34), K.sound('clang'), K.shake(2), K.shiver('D', 20), wait(26), D('…ONE MOMENT. THE LEFT ONE HAS GONE TO SLEEP.', null, { small: true }), S('TAKE YOUR TIME.'), wait(40),
  ]; } },

  // ---- the Grand Entrance, behind the great door: he has one thing to do
  { id: 'l_warden', room: 'hall', at: [26, 27], flat: 1, near: 110, man: -98, who: { D: { lord: 1, tall: 138, wide: 40 } }, mid: 30, script: (K) => { const { S, wait } = K, D = K.by('D'); return [
    K.start(24), D('WHO GOES THERE? NOBODY COMES THROUGH MY GATE!', null, { loud: 1 }), S('IT IS BEHIND ME.'), D('WHAT IS?'), S('THE GATE. I CAME THROUGH IT.'), wait(60), D('…THEN NOBODY LEAVES BY MY GATE!', null, { loud: 1 }), S('I AM NOT LEAVING.'), wait(44), D('YOU ARE MAKING THIS VERY DIFFICULT.'), wait(16),
    S('WERE YOU ASLEEP?'), D('I WAS WATCHING. WITH MY EYES SHUT. IT IS THE HARDEST KIND.'), wait(24), D('WAS IT LOCKED?'), S('IT WAS.'), D('THEN YOU CANNOT HAVE COME IN. ONLY ONE MAN CAN OPEN THAT GATE.'), S('HE OPENED IT.'), wait(80), D('…ON PURPOSE?', null, { small: true }), S('NOT ENTIRELY. THERE WAS A DRAUGHT.'), wait(60),
    D('NINE SIEGES I HAVE KEPT THAT GATE SHUT. AND HE LET YOU IN FOR THE AIR.'), wait(60), D('DO NOT TELL HIM THAT I WAS ASLEEP. I HAVE ONLY THE ONE THING TO DO.', null, { small: true }), wait(24), S('I WILL NOT TELL HIM.'), wait(30), D('COULD YOU GO OUT, AND COME IN AGAIN?'), S('NO.'), wait(24), D('THEN I SHALL HAVE TO KILL YOU FROM THIS SIDE.'), wait(30),
  ]; } },

  // ---- the end of the Drowned Wharf: nobody is in
  { id: 'l_hermit', room: 'wharf_d', at: [25, 23], flat: 1, near: 84, who: { D: { lord: 1, tall: 92, wide: 50, dx: -30 } }, mid: 40, script: (K) => { const { S, wait } = K, D = K.by('D'), rap = () => [K.sound('knock'), wait(14)]; return [
    K.start(30), rap(), rap(), rap(), wait(40), D('DO NOT KNOCK. THERE IS SICKNESS IN THIS HOUSE.'), S('WHAT SICKNESS?'), wait(40), D('…IT IS BROUGHT ON BY KNOCKING.', null, { small: true }), wait(40), rap(), wait(20), D('OW.', null, { hold: 24 }), wait(16), D('THERE. NOW IT HAS GONE TO MY CHEST.'), wait(40),
    S('THIS IS A SHIP.'), D('IT IS A HOUSE.'), S('THERE IS A SIGN. IT SAYS "QUIET LIFE".'), D('IT IS NOT A SIGN. IT IS A REQUEST.'), wait(36), D('FIRST THEY SAY: "WHAT A LOVELY BIG SHELL." AND THEN IT IS: "HOLD THE POT, BEATRICE."'), wait(40),
    S('WHOSE IS THE CLAW?'), wait(50), D('WHAT CLAW?'), S('THE ORANGE ONE.'), wait(60), D('…IT CAME WITH THE HOUSE.', null, { small: true }), wait(50),
    D('DO YOU KNOW WHAT A HARBOUR SOUNDS LIKE, WHEN NOBODY IN IT EVER FINISHES DROWNING?', null, { small: true }), wait(90), S('I AM GOING UP THERE TO SEE ABOUT IT.'), D('QUIETLY?'), wait(20), S('NO.'), wait(50), D('NO. NOBODY EVER DOES IT QUIETLY.', null, { small: true }), wait(40),
    D('I SHALL COUNT TO THREE. THEN I SHALL OPEN THIS DOOR, AND BE EXTREMELY RUDE TO YOU.'), S('I WILL WAIT.'), D('ONE.', null, { hold: 30 }), D('TWO.', null, { hold: 30 }), K.shiver('D', 40), K.sound('creak'), D('THREE!', null, { loud: 1, hold: 24 }), K.shiver('D', 14), K.sound('creak'), wait(70), D('…IT STICKS.', null, { small: true }), wait(50),
  ]; } },

  // ---- the head of the Tanners' Steps: he is out after sunset
  { id: 'l_provost', room: 'tanners_d', at: [33, 23], flat: 1, near: 110, man: -28, who: { D: { lord: 1, tall: 200, side: 'right', dx: -34, top: 334 } }, mid: 50, script: (K) => { const { S, wait } = K, D = K.by('D'); return [
    K.start(24), D('HALT. YOU ARE OUT OF DOORS AFTER SUNSET.'), S('THERE HAS NOT BEEN A SUNSET.'), D('THERE WAS. THERE WERE POSTERS.'), S('THAT WAS TWO HUNDRED YEARS AGO.'), D('THEN YOU ARE EXTREMELY LATE.'), wait(24), S('WHEN DOES THE CURFEW END?'), D('AT DAWN.'), wait(60), S('THERE IS NO DAWN.'), D('THAT IS HARDLY THE FAULT OF THE CURFEW.'), wait(24),
    S('SO THE WHOLE CITY IS UNDER ARREST.'), D('TWICE. SOME OF THEM WENT OUT TO ASK ABOUT IT.'), wait(30), D('SHOW ME YOUR PAPERS.'), S('I HAVE NONE.'), D('THEN HOW DO YOU KNOW WHO YOU ARE?'), S('PEOPLE KEEP SHOUTING IT AT ME.'), wait(30),
    D('AND WHAT IS YOUR BUSINESS OUT OF DOORS?'), S('I AM GOING TO FETCH THE DAWN.'), wait(80), D('…THAT WILL REQUIRE A PERMIT.'), S('WHO SIGNS IT?'), D('I DO.'), S('WILL YOU?'), wait(100), D('NO.'), S('I THOUGHT THAT I WOULD ASK.'), wait(50),
    D('IF IT EVER DID COME UP. WHAT WOULD ALL MY LAMPS BE FOR?', null, { small: true }), wait(60), S('THE NIGHT AFTER.'), wait(20), K.act('D', 'shut'), wait(10), K.sound('clank'), wait(80), D('…YOU ARE STILL UNDER ARREST.', null, { small: true }), wait(40),
  ]; } },

  // ---- the garden at the head of Dukes' Row: he is not to touch the grass
  { id: 'l_duke', room: 'dukesrow_h', at: [31, 48], flat: 1, near: 110, who: { D: { lord: 1, tall: 178, side: 'right', dx: -52, top: 292, name: 'DUKE ORMOLU' } }, mid: 60, script: (K) => { const { S, wait } = K, D = K.by('D'); return [
    K.start(24), D('DO NOT TOUCH THE GRASS! THAT GRASS COST MORE THAN YOUR VILLAGE!', null, { loud: 1 }), S('WHICH VILLAGE?'), D('ANY VILLAGE.'), wait(30), S('IS THAT A HAT?'), wait(30), D('IT IS A WIG! IT TOOK FOUR HUNDRED HORSES!', null, { loud: 1 }), S('HAD THEY FINISHED WITH IT?'), D('THEY WERE COMPENSATED.'), wait(24), S('WHAT ARE THE SHEARS FOR?'), D('HEDGES. LAWNS. COUSINS.'), wait(40),
    D('ALL THAT YOU SEE IS MINE. I HAVE BOUGHT THE MOON AS WELL. THEY ARE WAITING FOR A CART.'), wait(20), S('YOU ARE DEAD, YOUR GRACE.'), D('NONSENSE. I PAID NOT TO BE.'), S('WHAT DID IT COST?'), D('EVERYTHING THAT I HAD. I THOUGHT IT VERY REASONABLE.'), wait(50), S('THEN WHOSE IS ALL THIS?'), wait(80), D('…THAT IS A MATTER OF PAPERWORK.', null, { small: true }), wait(50),
    D('I HAVE A SON, YOU KNOW.'), S('WHAT IS HE LIKE?'), wait(80), D('EXPENSIVE.'), wait(60),
    D('COME, NOW. WHAT WOULD YOU TAKE TO GO AWAY?'), S('THE DAWN.'), D('WHO OWNS IT?'), S('NOBODY.'), wait(20), D('THEN WHY WOULD ANYBODY WANT IT?'), wait(60), S('I AM STANDING ON THE GRASS, YOUR GRACE.'), wait(70), D('…HOW MUCH OF IT?', null, { small: true }), S('BOTH FEET.'), wait(20), D('THEN I SHALL TRIM YOU AT THE ANKLES!', null, { loud: 2 }), wait(24),
  ]; } },

  // ---- the head of the Armoury: they are not speaking
  { id: 'l_twins', room: 'armoury_4f', at: [40, 23], flat: -1, near: 150, man: 0, breath: 90, lean: 0.44, who: { E: { lord: 1, part: 0, pre: 'e_', as: 'castellan1', tall: 164, side: 'left', dx: -30, top: 190 }, Y: { lord: 1, part: 1, pre: 'y_', as: 'castellan2', tall: 164, side: 'right', dx: -30, top: 190 } }, mid: 0, script: (K) => { const { S, wait } = K, E = K.by('E'), Y = K.by('Y'); return [
    K.start(24), E('HALT!', null, { loud: 1 }), Y('I SAY HALT!', null, { loud: 1 }), E('I HAD ALREADY SAID IT.'), S('I HAVE HALTED.'), E('HE HALTED FOR ME.'), wait(24), K.face(-1), Y('STRANGER. TELL MY BROTHER THAT YOU HALTED FOR ME.'), S('HE IS JUST THERE.'), Y('WE ARE NOT SPEAKING.'), wait(24), S('WHY NOT?'), Y('ASK HIM WHO HAS MY GOOD HELMET.'), wait(16),
    K.face(1), wait(20), S('WHO HAS HIS GOOD HELMET?'), E('TELL HIM THAT IT IS MINE. TELL HIM THAT MOTHER SAID SO.'), wait(10), K.face(-1), wait(20), S('HE SAYS THAT—', { cut: true }), Y('I HEARD WHAT HE SAYS!', null, { loud: 1 }), wait(40), S('YOU ARE TWINS. IT FITS YOU BOTH.'), wait(60), E('THAT IS NOT THE POINT!', null, { loud: 1, hold: 26 }), Y('THAT IS NOT THE POINT!', null, { loud: 1, hold: 26 }), wait(70),
    Y('…WE AGREED ABOUT SOMETHING.', null, { small: true }), E('TELL HIM NOT TO MAKE ANYTHING OF IT.', null, { small: true }), wait(40), K.face(1), S('I ONLY WANT THE DOOR.'), E('IT HAS TWO LOCKS. I HAVE ONE OF THE KEYS.'), Y('AND I HAVE THE OTHER. SO THAT NEITHER OF US CAN GO THROUGH WITHOUT HIS BROTHER.'), S('HAVE YOU EVER OPENED IT?'), wait(60), E('WE SHOULD HAVE TO AGREE WHO GOES FIRST.'), wait(40),
    S('WHICH OF YOU AM I TO FIGHT?'), E('ME.', null, { hold: 20 }), Y('ME.', null, { hold: 20 }), wait(40), E('…TELL HIM THAT WE COULD SHARE.'), Y('TELL HIM THAT WE HAVE NEVER SHARED ANYTHING.'), S('YOU COULD EACH HAVE A HALF.'), wait(70), Y('I WANT THE HALF WITH THE HEAD.'), wait(16), E('HE ALWAYS HAS THE HALF WITH THE HEAD!', null, { loud: 2 }), wait(20),
  ]; } },

  // ---- the last of the Mirrors: he has come a long way to look at him
  { id: 'l_glass', room: 'mirrors_66', at: [36, 23], flat: 1, near: 110, man: -38, duck: 0.24, who: { M: { lord: 1, tall: 62, wide: 24 } }, mid: 8, script: (K) => { const { S, wait } = K, M = K.by('M'); return [
    K.start(30), M('WHO ARE YOU?'), wait(20), S('…THAT IS WHAT I WAS GOING TO SAY.'), M('I KNOW.'), wait(30), M('NO.'), S('I HAVE NOT ASKED YOU ANYTHING.'), M('YOU WERE GOING TO ASK WHETHER I WOULD LET YOU PAST.'), wait(40), S('STOP THAT.', { hold: 16 }), M('STOP THAT.', null, { hold: 24 }), wait(40),
    S('MY SCARF DOES NOT DO THAT.'), M('IT DOES FROM THIS SIDE.'), wait(20), M('AND THAT IS NOT A KNOT, ON OUR HEAD. WE TELL PEOPLE THAT IT IS A KNOT.'), wait(60), S('IT IS A KNOT.'), M('IT IS A BUN.'), wait(70), S('…DOES ANYBODY ELSE KNOW?', { small: true }), M('EVERYBODY.', null, { small: true }), wait(50),
    M('MAY I SAY SOMETHING FIRST? JUST ONCE? IT IS ALWAYS YOU WHO GOES FIRST.'), S('GO ON, THEN.'), wait(120, 1), M('…I HAVE NOT PREPARED ANYTHING.', null, { small: true }), wait(60),
    M('WHEN YOU LOOK IN A GLASS, YOU LOOK OVER YOUR OWN SHOULDER. IN CASE THEY ARE STANDING THERE.'), wait(80), S('THEY NEVER ARE.'), M('NO. I LOOK AS WELL.', null, { small: true }), wait(100), S('I WOULD RATHER NOT FIGHT YOU.'), M('I WAS JUST GOING TO SAY THAT.'), wait(60), S('AFTER YOU.'), wait(50), M('…THANK YOU.', null, { small: true }), wait(30),
  ]; } },

  // ---- the great hall of the Keep: he is announced
  { id: 'l_heralds', room: 'keep_9l', at: [49, 23], flat: 1, near: 110, who: { R: { lord: 1, part: 0, pre: 'red_', as: 'herald1', tall: 120 }, E: { lord: 1, part: 1, pre: 'vert_', as: 'herald2', tall: 120 }, B: { lord: 1, part: 2, pre: 'sable_', as: 'herald3', tall: 120 } }, mid: 116, script: (K) => { const { S, wait } = K, R = K.by('R'), E = K.by('E'), B = K.by('B'), cry = (by, t) => by(t, null, { loud: 1, hold: 26 }), toot = (...f) => f.flatMap((q) => [K.tone('sawtooth', q, q, 0.22, 0.05), K.tone('square', q, q, 0.22, 0.02), wait(9)]); return [
    K.start(24), ...toot(294, 294, 440), wait(20), cry(R, 'HEAR YE!'), cry(E, 'HEAR YE!'), cry(B, 'HEAR YE!'), wait(20), S('I AM STANDING JUST HERE.'), wait(16), R('WHOM DO WE ANNOUNCE?'), S('STRAKER.'), ...toot(294, 440), cry(R, 'LORD STROKER OF BALMORE!'), S('STRAKER. OF BELLMOURN.'), ...toot(294, 440), cry(E, 'LORD BAKER OF THE MOURNING BELL!'), wait(60), S('…THAT WILL DO.'), wait(20),
    B('HIS TITLES?'), S('I HAVE NONE.'), B('HE MUST HAVE TITLES. WE ARE PAID BY THE TITLE.'), R('WHAT IS IT THAT YOU DO, SIR?'), S('I HAVE KILLED EVERYTHING BETWEEN HERE AND THE FRONT DOOR.'), wait(60), cry(R, 'THE… TIDIER OF ROOMS!'), cry(E, 'THE UNINVITED!'), cry(B, 'THE LATE!'), S('I AM NOT LATE.'), wait(40), B('WE ARE THINKING AHEAD.'), wait(40),
    S('DOES HE EVER RECEIVE ANYBODY?'), R('NEVER.'), S('THEN WHAT DO YOU ANNOUNCE?'), wait(70), E('…THE SOUP.', null, { small: true }), wait(30), B('HEAR YE. LEEK.', null, { small: true }), wait(70),
    R('THERE IS ONE OTHER THAT WE KNOW. IT IS THE ONE FOR FUNERALS.'), S('WHOSE?'), B('THERE IS A GAP LEFT FOR THE NAME.'), wait(70),
    ...(K.seen('r_death') ? [S('PUT "ORMOLU". LORD PEREGRINE.'), R('AND HIS TITLES, SIR?'), wait(80), S('HE WENT IN FIRST.'), wait(50), ...toot(220, 220, 294).map((q, i) => (i % 3 === 2 ? wait(26) : q)), wait(40), R('HEAR YE.', null, { small: true }), wait(80)] : [S('IT IS "BAKER". WITH A B.'), wait(30), R('MOST KIND, SIR.'), wait(30)]),
  ]; } },
];

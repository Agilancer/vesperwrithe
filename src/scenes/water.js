// THE REFLECTION: Lord Velscour as he is in the water (src/areas/inverted.js), after the ending (late: 1). He is everything the lord is not: civil, honest, and quite easy about his height.
// He has kept the place since there was a castle to be reflected, and dusts it. There is somebody in his throne room who said he would only be a minute (src/foes/redo/other.js).
const beaten = (s) => !!(s.loreSeen && s.loreSeen.iv_other);
export const WATER = [
  // ---- the cistern under the grate: he is made welcome, by the wrong one
  { id: 'w_host', room: 'inverted_1', at: [71, 23], flat: 1, near: 64, late: 1, cold: 1, lens: 'man', mid: 16, when: (s) => !beaten(s), script: (K) => { const { S, V, wait } = K; return [
    K.start(14), K.man(30, 'idle'), wait(24), S('YOU\'RE DEAD.'), V('OH, HE IS. GOOD EVENING. I\'M ONLY WHAT HE LOOKED LIKE.', 'talk'), wait(10), V('I DO APOLOGISE ABOUT THE FLOOR.', 'talk'), S('WHAT ABOUT IT?'), V('IT\'S THE CEILING.', 'idle'), wait(40),
    S('YOU\'RE THE SAME SIZE AS HE WAS.'), V('YES. I\'M SMALL.', 'talk'), wait(34), S('HE SAID IT WAS THE LENS.'), V('IT WASN\'T THE LENS.', 'idle'), wait(30), S('THANK YOU.'), V('NOT AT ALL. TWO HUNDRED YEARS HE STOOD ON A BOX TO SHAVE. I HAD TO STAND ON ONE TOO.', 'talk'), wait(16),
    S('WHAT DO YOU DO DOWN HERE?'), V('I DUST.', 'grand'), S('ELEVEN HUNDRED ROOMS?'), V('TEN HUNDRED AND NINETY-NINE. THERE\'S SOMEBODY IN THE THRONE ROOM.', 'aside', { small: true }), S('WHO?'), wait(50), V('…WELL. THIS IS AWKWARD.', 'huff'), wait(30), V('YOU.', 'idle', { small: true }), wait(60),
    V('HE CAME IN ONE EVENING AND ASKED IF HE MIGHT SIT DOWN FOR A MINUTE. I WISH YOU\'D HAVE A WORD. HE LISTENS TO NOBODY ELSE.', 'talk'), S('HE WON\'T LISTEN TO ME.'), V('NO. MIND THE LAMPS. THEY STAND UP.', 'talk'), wait(10), K.out(), wait(20),
  ]; } },

  // ---- the last font: there is a door, and somebody is practising behind it
  { id: 'w_line', room: 'inverted_f', at: [10, 48], flat: -1, near: 74, late: 1, cold: 1, lens: 'man', mid: 24, when: (s) => !beaten(s), who: { O: { foe: 'other', at: 124, hide: 1, name: 'BEHIND THE DOOR', safe: 1 } }, script: (K) => { const { S, V, wait } = K, O = K.by('O'); return [
    K.start(20), O('DON\'T GET UP. I DIDN\'T.', null, { small: true }), wait(44), O('…NO. "PLEASE. DON\'T GET UP."', null, { small: true }), wait(30), K.man(24, 'idle', { away: 1 }), wait(20), V('HE\'S BEEN AT THAT ONE SINCE SPRING.', 'aside', { small: true }), S('WHO\'S IT FOR?'), V('WHOEVER COMES. NOBODY HAS.', 'talk', { small: true }), wait(24),
    O('"AH. I\'VE BEEN EXPECTING YOU."', null, { small: true }), wait(30), O('…I HAVEN\'T, THOUGH.', null, { small: true }), wait(50), S('IS HE ANY GOOD?'), V('AT THE LINES?', 'idle'), S('WITH THE SWORD.'), V('OH. YES. HE\'S YOU.', 'talk'), wait(16), V('AND THE GLASS COPIES HIM. SO WHEN HE HAS FINISHED HITTING YOU, I\'M AFRAID HE HASN\'T.', 'talk'), wait(14),
    S('ANYTHING ELSE?'), V('HE GETS TIRED. HE\'LL WANT TO SIT DOWN.', 'talk'), S('AND THEN?'), V('DON\'T LET HIM ENJOY IT.', 'point'), wait(24), O('DON\'T GET UP! I DIDN\'T!', null), wait(34), V('THAT WAS THE BEST ONE YET, ACTUALLY.', 'aside', { small: true }), wait(10), K.out(), wait(16),
  ]; } },

  // ---- the ring beyond the throne room: the chair is free
  { id: 'w_chair', room: 'inverted_g', at: [30, 23], flat: -1, near: 70, late: 1, cold: 1, lens: 'man', mid: 20, when: beaten, script: (K) => { const { S, V, wait } = K; return [
    K.start(14), K.man(28, 'idle'), wait(20), V('HE\'S GONE. IT\'S VERY QUIET.', 'talk'), S('YOUR CHAIR\'S FREE.'), V('OH, I COULDN\'T. MY FEET DON\'T REACH THE FLOOR.', 'idle'), S('NEITHER DID HIS.'), V('NO. BUT HE MINDED.', 'talk'), wait(60),
    V('I THOUGHT I MIGHT PUT A PLANT ON IT.', 'talk'), S('PUT A PLANT ON IT.'), wait(30), V('WAS HE VERY ANGRY? AT THE END. THE OTHER ONE. MINE.', 'aside', { small: true }), wait(30), S('NO. NOT AT THE END.'), wait(50), V('I\'M GLAD. HE NEVER ONCE LOOKED AT ME WITHOUT SHOUTING.', 'idle', { small: true }), wait(40),
    V('WILL YOU COME AGAIN?', 'talk'), S('IS THERE ANYTHING LEFT TO KILL?'), V('A GREAT DEAL. I CAN\'T SEEM TO GET THEM TO LEAVE.', 'talk'), S('THEN YES.'), V('HOW KIND. MIND THE STEP ON YOUR WAY OUT. IT\'S A CHANDELIER.', 'grand'), wait(10), K.out(), wait(16),
  ]; } },
];

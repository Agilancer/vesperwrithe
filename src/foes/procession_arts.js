// The Black Procession's repainted companies: each has a module of its own in src/foes/procession_arts/ (pNN.js) with
// the moves it adds to its drill, what it wears (src/foecloth.js) and burns (src/flames.js), and how it guards
// itself. Pure data and behaviour, like every family module: nothing here imports the engine (the castle builder
// reads the roster in node), and each hook is handed F and this family's helpers X (src/foes/procession.js).
import p01 from './procession_arts/p01.js';
import p02 from './procession_arts/p02.js';
import p03 from './procession_arts/p03.js';
import p04 from './procession_arts/p04.js';
import p05 from './procession_arts/p05.js';
import p06 from './procession_arts/p06.js';
import p07 from './procession_arts/p07.js';
import p08 from './procession_arts/p08.js';
import p09 from './procession_arts/p09.js';
import p10 from './procession_arts/p10.js';
import p11 from './procession_arts/p11.js';
import p12 from './procession_arts/p12.js';
import p13 from './procession_arts/p13.js';
import p14 from './procession_arts/p14.js';
import p15 from './procession_arts/p15.js';
import p16 from './procession_arts/p16.js';
import p21 from './procession_arts/p21.js';
import p22 from './procession_arts/p22.js';
import p23 from './procession_arts/p23.js';
import p24 from './procession_arts/p24.js';
import p25 from './procession_arts/p25.js';
import p27 from './procession_arts/p27.js';
import p28 from './procession_arts/p28.js';
import p31 from './procession_arts/p31.js';
import p32 from './procession_arts/p32.js';
import p33 from './procession_arts/p33.js';
import p35 from './procession_arts/p35.js';
import p36 from './procession_arts/p36.js';

export const ARTS = Object.fromEntries([p01, p02, p03, p04, p05, p06, p07, p08, p09, p10, p11, p12, p13, p14, p15, p16, p21, p22, p23, p24, p25, p27, p28, p31, p32, p33, p35, p36].map((a) => [a.n, a]));

import {INK,HERO as H,PHOBOS as P,FOES_DEAD as D,FOES_BEASTS as B,ENV as E,ZOMBIE as Z,GORE} from '../palette.mjs';
export const I=INK;
export const ramps={
 iron:[...H.iron,H.steel[3]],steel:[H.iron[0],...H.steel],ink:[I,H.trouser[1],H.trouser[2],H.trouser[3],H.shirt[0],H.shirt[1]],
 bone:P.bone,pearl:[H.trouser[2],Z.bone[0],...H.shirt],gold:[H.leather[1],...H.gold],sun:[...H.gold,H.steel[4]],
 tide:H.coat,jade:D.soul,soul:D.soul,red:P.blood,rose:B.pink,plum:[H.trouser[1],...Z.shroud],
 bark:[H.leather[1],...Z.fleshC],hide:[H.leather[1],H.leather[2],...H.skin.slice(0,4)],
 copper:[H.leather[1],H.leather[3],H.rust[1],H.rust[2],H.gold[2],H.gold[3]],
 frost:[E.ice[1],E.ice[2],E.ice[4],E.ice[5],E.ice[6],H.steel[4]],blue:[E.ice[0],E.ice[1],E.ice[2],E.ice[4],E.ice[5],E.ice[6]],
 coal:[GORE.blood[0],...E.flame.slice(0,5)],fire:E.flame,violet:[...H.scarf,H.shirt[3]]
};
export const pigments=[0,...new Set([I,...Object.values(ramps).flat(),...H.skin,...H.hair,...Z.fleshB,...GORE.blood])];
if(pigments.some(c=>!Number.isInteger(c)))throw Error('Invalid palette entry');

import {specials} from '../../../src/bosses/specials.js';

import {duels} from '../../../src/bosses/duels.js';
// Frame durations and advance remain part of the combat contract.
export const stride=d=>Math.round(d.H*(/beast|hound/.test(d.type)?.46:/worm|coil/.test(d.type)?.27:.36));
export function tracks(d){
 const heavy=/brute|wyrm|lord/.test(d.type),starter=d.area==='road',cad=starter?10:heavy?6:d.index%4;
 const cast=44+cad,walk=heavy?3:2;
 const blows=(n,hold)=>[3,3,3,3,3,3,3,n-21,hold,2,2,2,2,2,2,3,3,3,4,4,4];
 const duel=duels[d.area],timing=beats=>beats.flatMap(([n,v])=>Array(n).fill(v));
 return {arrival:[4,3,3,3,3,2,2,2,2,2,3,3,4],idle:Array(16).fill(4),walk:Array(20).fill(walk),
  sweep:blows(25+cad,9),drive:blows(22+cad,7),cast:blows(cast-10,10),
  signature:[3,3,3,3,3,3,3,4,4,specials[d.area][10],3,2,2,2,2,2,2,2,2,2,3,3,3,3,4,4,4],
  spent:[2,2,2,2,3,heavy?5:3,3,2,2,2,2],
  fury:[3,3,3,2,2,2,3,3,4,5,4,3,3,3,3,3,4],
  ascend:[3,3,3,3,3,4,5,5,5,4,3,3,3,4,4,4],hurt:[2,2,2,2,3,3,3],
  death:[3,3,3,3,4,4,4,4,4,4,4,4,4,5,5,5,6,7,12],
  [duel.id]:timing(duel.beats),[duel.reply]:timing(duel.timing),[duel.travel]:timing(duel.steps)}
}

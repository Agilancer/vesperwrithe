// The Pestwarden (atlas foe_pestilence), painted in panoply/great.mjs on the skeleton Lord Straker was remade with, and the
// rot he flings.
import { Atlas } from '../px.mjs';
import { FOES_BEASTS } from '../palette.mjs';
import { bakeFamily, keepTones, frames } from './_garrison.mjs';
import { kinds as PANOPLY } from './panoply/index.mjs';

const A = FOES_BEASTS.acid;
// a gobbet of the rot, turning as it flies: a lit crust over a darker core, a bead of bile on its trailing side
const spore=frames(4,(L,c,i)=>{
  const ox=[0,1,0,-1][i],oy=[0,0,1,0][i];
  for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++){const r=Math.hypot(x+.5,y+.5*1.1);if(r>4.2-(i&1)*.4)continue;const v=-(x+y)/6;L.px(c[0]+x,c[1]+y,r>3.2?A[1]:v>.25?A[5]:v>-.2?A[4]:A[2]);}
  L.rect(c[0]-2+ox,c[1]-2+oy,2,1,A[6]);
  L.rect(c[0]+3-ox,c[1]+3,2,2,A[3]);
},20);
export function bake(){
  return keepTones(bakeFamily('pw',{ pestwarden: PANOPLY.pestwarden() },new Atlas(1536),{shots:{spore}}));
}

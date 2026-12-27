// Room-local flats for the last of the principals who is still played on the company's rig, the maestro. Both plates live in the actor's lazy atlas.
// (The giant had one here too, and a step after him: he has a wall of his own now, and a hand. src/bosses/giant.js)
import {draw,need} from '../assets.js';
import {procession} from './procession_roster.js';
const maestro=procession.at(-1);
export function showSet(ctx,G,cx,cy){
 const k=G.roomId===maestro.room?maestro:null;
 if(!k||!need(k.atlas))return;
 const boss=G.boss;
 const live=boss&&!boss.dead&&!boss.asleep&&!boss.dying;
 const x=k.x-cx,y=k.y-cy;
 draw(ctx,k.atlas,live&&boss.phase>1?'set1':'set0',x,y);
 if(live&&boss.phase===3)for(let i=0;i<22;i++){
   const dx=(i%2?-1:1)*(151+(i*13)%46);
   const u=Math.round(x+dx),v=Math.round(y-((G.tick+19*i)%116));
   ctx.fillStyle=i%2?'#742746':'#9a6417';
   ctx.fillRect(u,v,2,5);ctx.fillRect(u-1,v+2,2,4);
 }
}

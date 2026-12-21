// Room-local flats for the last two principals. The giant leaves a permanent
// one-way step after defeat. Both plates live in the actors' lazy atlases.
import {draw,need} from '../assets.js';
import {procession} from './procession_roster.js';
const [giant,maestro]=procession.slice(-2);
export function showSet(ctx,G,cx,cy){
 const k=G.roomId===giant.room?giant:G.roomId===maestro.room?maestro:null;
 if(!k||!need(k.atlas))return;
 const boss=G.boss;
 const live=boss&&!boss.dead&&!boss.asleep&&!boss.dying;
 const x=k.x-cx,y=k.y-cy;
 if(k===giant){
   const up=live?Math.min(1,(boss.t-(boss.wokeAt??boss.t))/42):0;
   ctx.save();ctx.beginPath();ctx.rect(0,0,G.ww,y);ctx.clip();
   draw(ctx,k.atlas,live?'set1':'set0',x,y+Math.round(137*(1-up)));
   if(up===1){
     const blink=(boss.t-boss.wokeAt)%167<6;
     for(const side of [-1,1]){
       const lit=boss.action==='eye'&&boss.key>=3&&boss.key<=8&&side===boss.face;
       const look=Math.round(Math.max(-3,Math.min(3,(G.player.x-k.x-side*34)/28)));
       draw(ctx,k.atlas,lit?'lid1':blink?'lid2':'lid0',x+side*34+(blink?0:look),y-136,side<0);
     }
   }
   ctx.restore();
   if(!live&&G.save.bosses[k.id]&&(!boss||boss.dead))draw(ctx,k.atlas,'idle_0',x,y);
 }else{
   draw(ctx,k.atlas,live&&boss.phase>1?'set1':'set0',x,y);
   if(live&&boss.phase===3)for(let i=0;i<22;i++){
     const dx=(i%2?-1:1)*(151+(i*13)%46);
     const u=Math.round(x+dx),v=Math.round(y-((G.tick+19*i)%116));
     ctx.fillStyle=i%2?'#742746':'#9a6417';
     ctx.fillRect(u,v,2,5);ctx.fillRect(u-1,v+2,2,4);
   }
 }
}
export function fallenHand(G,p,bottom){
 if(G.roomId!==giant.room||!G.save.bosses[giant.id]||G.boss&&!G.boss.dead)return null;
 const x=p.x-giant.x,top=giant.y-(x>16?48:87);
 return x>=-65&&x<61&&p.y<=top&&top<=bottom?top:null;
}

// An action can leave a hazard in world coordinates, change the next
// decision, or expose a recovery. Events fire once per committed clip.
export function aftermath(e,F,action){
 const {home:y,face:s,origin:x,level:h}=e;
 const old=e.targetX,land=e.x,dir=Math.sign(F.p.x-land)||s;
 const pin=(at,wait,life=18)=>{
  if(at>8&&at<F.G.rw-8)e.magic.push({kind:1,x:at,y,t:-wait,end:life})
 };
 const shot=(at,height,vx,vy=0,fall=0,wait=19,bounce=0)=>{
  if(at>=0&&at<F.G.rw)e.magic.push({kind:0,x:at,y:y-height,vx,vy,gravity:fall,t:-wait,end:135,bounce})
 };
 const punish=()=>{e.queue='';return true};
 switch(action){
  case 'overfly':
   for(let i=1;i<=h+1;i++)pin(x+(land-x)*i/(h+2),22+11*i,12);
   break;
  case 'exhume':pin(x,26,38);break;
  case 'moult':if(e.broken)return punish();break;
  case 'redact':pin(old,30);break;
  case 'drain':if(e.fed)e.queue='YD';else if(e.queue[0]==='D')e.queue='';break;
  case 'dredge':shot(x+265*s,19,-3.4*s,-3,.15,18,2);break;
  case 'shackle':pin(land-111*dir,27,26);break;
  case 'glissando':shot(dir>0?e.right:e.left,17,-dir*4,0,0,32);break;
  case 'stoop':if(!e.connected)return punish();break;
  case 'carrion':pin(old,25,12);break;
  case 'echoes':for(let z of [-1,1])shot(old,21,3*z,0,0,30);break;
  case 'binary':for(let z of [-1,1])shot(x+z*119,159,-z*1.95,-1,.105,24,1);break;
  case 'talons':if(!e.connected)e.queue='X'+e.queue.replace(/^X/,'');break;
  case 'pounce':if(e.connected&&!e.repeat){e.queue='X'+e.queue;e.repeat=true}else e.repeat=false;break;
  case 'surf':shot(land,18,-s*4.1,0,0,22);break;
  case 'piston':if(!e.connected)return punish();break;
  case 'chase':if(Math.abs(land-F.p.x)>106)e.queue='Y'+e.queue.replace(/^Y/,'');break;
  case 'levy':if(e.fed)e.queue='X'+e.queue;else e.queue=e.queue.replace(/^X/,'');break;
  case 'exchange':shot(x,37,dir*3.2,0,0,26);break;
  case 'rootwalk':for(let i=0;i<3;i++)pin(x-68*s+i*89*s,28+i*16,15);break;
  case 'hook':if(!e.connected)return punish();break;
  case 'belly':for(let z of [-1,1])shot(land,14,z*3.7,-4,.18,18,1);break;
  case 'ram':if(Math.min(land-e.left,e.right-land)<6)return punish();break;
  case 'portcullis':for(let z of [-1,1])shot(x+s*79,24,z*3.9,0,0,24);break;
  case 'fleche':if(dir!==s)e.queue='D'+e.queue.replace(/^D/,'');break;
  case 'pilgrim':pin(x+102*s,22,33);break;
  case 'syzygy':pin(x,22);if(h===3)pin(F.p.x,48,14);if(!e.connected)return true;break
 }
 return false
}

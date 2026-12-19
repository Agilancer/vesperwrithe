// A young werewolf on its hocks. Feet, wrists and head key independently of its spine.
import { fr, cycle, fade, INK, S, Cc } from './_elements.mjs';
import { ramp } from '../px.mjs';

const coat=ramp('#18142c','#2a213c','#443657','#625579','#8f85a6','#c5bdc6');
const bib=ramp('#39253d','#644559','#91616a','#c1887c','#e7bd97','#fff1bc');
const mane=ramp('#121125','#1a1a34','#282947','#3a4165','#6379a0','#afbcd0');
const fang=ramp('#613f47','#996666','#e8caa2','#fff4c8');
const eye=ramp('#571837','#a63727','#ff7822','#ffda50','#fff8ac');
const plus=([x,y],a,b)=>[x+a,y+b];

function paint(k,p) {
  const {hip,neck,near,far,hand,paw,tail=0,bite=0,pin=0,tilt=0}=p;
  const layer=fn=>k.part(fn,{sep:INK});
  const leg=(foot,side)=>{
    const R=side?mane:coat, knee=plus(hip,side?7:4,4), hock=plus(foot,-4,-5);
    k.tube([hip,knee,hock,plus(foot,0,-2),plus(foot,4,-2)],[9,7,4,4,3],R,{i:side?1:2});
    k.ball(plus(foot,2,-2),4,2,R);
    for(const n of [3,5]) k.line(plus(foot,n,-2),plus(foot,n+1,-1),fang[side?0:2]);
  };
  const arm=(wrist,side)=>{
    const R=side?mane:coat, elbow=[(neck[0]+wrist[0])/2-5,(neck[1]+wrist[1])/2+2];
    k.tube([neck,elbow,wrist],[9,5,6],R,{i:side?1:2});
    k.ball(plus(wrist,1,0),4,3,R);
    k.poly([plus(elbow,-1,-3),plus(elbow,-6,3),plus(elbow,3,1)],R);
    for(let n=-1;n<=1;n++) {
      const tip=plus(wrist,6-Math.abs(n),n*2+1);
      k.tube([plus(wrist,0,n),tip,plus(tip,1,2)],[1.5,1,1],fang,{i:side?0:1});
    }
  };
  layer(()=>{
    const mid=plus(hip,-13,5+tail), tip=plus(hip,-26,-2+tail*1.4);
    k.tube([hip,plus(hip,-6,1),mid,plus(tip,4,3),tip],[4,6,8,5,1],mane);
    k.poly([plus(mid,-2,-3),plus(tip,4,1),plus(tip,-1,-2),plus(tip,4,5),plus(mid,-2,3),plus(mid,-4,0)],coat,{i:4});
  });
  layer(()=>leg(far,true)); layer(()=>arm(paw,true));
  layer(()=>{
    k.tube([hip,neck],[11,16],coat);
    k.ball(neck,9,8,coat);
    k.tube([plus(hip,2,2),plus(neck,5,4),plus(neck,7,-2)],[4,7,8],bib,{i:3});
    for(let n=0;n<4;n++) {
      const q=plus(neck,-2-n*2,-7+n*3);
      k.poly([plus(q,-7,-3),plus(q,4,0),plus(q,3,7),plus(q,-6,5),plus(q,-2,3)],mane,{i:3});
      k.line(plus(q,-6,-2),plus(q,2,0),coat[4]);
    }
  });
  layer(()=>leg(near,false));
  layer(()=>arm(hand,false));
  layer(()=>{
    const h=plus(neck,5,-4), a=(x,y)=>plus(h,x,y+tilt*x);
    for(const d of [5,-3]) {
      k.poly([a(d-4,-2),a(d-4-pin*5,-14+pin*6),a(d+3,-5),a(d+2,-1)],mane,{i:3});
      k.poly([a(d-3-pin*4,-11+pin*5),a(d-2,-5),a(d+1,-4)],bib,{i:2});
    }
    k.ball(h,8,7,coat,{i:3});
    k.poly([a(-3,-4),a(3,-6),a(8,-2),a(13,-1),a(14,2),a(4,4),a(-3,2)],coat,{i:4});
    k.poly([a(-1,1),a(5,0),a(13,1),a(11,4+bite),a(5,5+bite),a(-2,5)],bib,{i:4});
    k.poly([a(1,2),a(13,1),a(11,2+bite),a(5,3+bite)],mane,{i:0});
    if(bite>=2) k.line(a(6,3+bite),a(10,2+bite),eye[1]);
    for(const j of [5,9]) k.line(a(j,1),a(j,2+Math.min(bite,2)),fang[3]);
    k.ball(a(13,0),2.5,1.8,mane,{i:1}); k.px(a(14,-1),coat[5]);
    k.poly([a(-6,1),a(-11,-1),a(-7,4),a(-9,5),a(-1,7),a(2,2)],bib,{i:3});
    k.poly([a(-4,-4),a(4,-2),a(7,-3),a(5,0),a(0,0)],mane,{i:0});
    if(!p.shut) { k.line(a(1,-2),a(4,-1),eye[2]); k.dot(a(3,-1),eye[4],2,1); }
    k.line(a(-1,-5),a(5,-3),coat[5]);
  });
}

const base={hip:[-5,-12],neck:[2,-22],near:[-6,0],far:[6,0],hand:[-1,-6],paw:[13,-8]};
const down={hip:[-7,-9],neck:[-2,-15],hand:[4,-4],paw:[10,-5],tail:-3,pin:1};
const leap={hip:[-9,-18],neck:[3,-21],hand:[15,-15],paw:[19,-20],near:[-15,-6],far:[-20,-11],tail:-3,pin:1,bite:4};
const flat={hip:[-9,-4],neck:[3,-4],near:[-13,0],far:[-17,-2],hand:[9,-3],paw:[14,-4],tail:-2,pin:1,shut:true};
const howl={neck:[0,-25],hip:[-5,-14],hand:[4,-10],tilt:-.6,bite:5};
function anims() {
  const gait={loop:true,speed:1.6,frames:cycle(10,3,t=>{
    const stride=u=>[Math.round(10*Cc(u))-3,-Math.round(6*Math.max(0,-S(u)))];
    return {near:stride(t),far:stride(t+.5),hip:[-6,-13+2*Cc(t*2)],neck:[4,-20+2*S(t*2)],
      hand:[5-10*Cc(t),-9-4*Cc(t)],paw:[6+10*Cc(t),-9+4*Cc(t)],tail:S(t)*3,pin:.55,bite:1};
  })};
  const landing={frames:[fr(6,down),fr(7,{...down,neck:[2,-17]}),fr(7)]};
  return {
    idle:{loop:true,frames:cycle(6,9,t=>({neck:[2,-22+S(t)],tail:3*Cc(t),hand:[-1,-6+S(t)],bite:S(t)>.5?1:0}))},
    move:gait,run:gait,crouch:{frames:[fr(7,{...down,neck:[1,-18]}),fr(12,down)]},
    attack:{hit:[3,4],box:[5,-24,26,21],frames:[fr(8,down),fr(10,{...down,bite:4,tilt:-.18}),
      fr(3,{...down,neck:[4,-17],bite:5}),fr(4,{...down,hip:[0,-11],neck:[11,-14],hand:[17,-5],bite:5}),
      fr(4,{...down,neck:[9,-13],hand:[15,-4]}),fr(10,{...down,neck:[6,-14],tilt:.14}),fr(9,down),fr(6)]},
    air:{loop:true,hit:[0,1],box:[1,-24,24,21],frames:[fr(6,leap),fr(6,{...leap,paw:[17,-14],tail:0})]},
    jump:{frames:[fr(6,down),fr(7,leap),fr(8,{...leap,near:[-7,-7],hand:[9,-8]})]},
    pland:landing,land:landing,howl:{hit:2,frames:[fr(8,down),fr(6,{tilt:-.3}),fr(14,howl),fr(7,{tilt:-.24}),fr(5)]},
    hurt:{frames:[fr(5,{neck:[-6,-21],tilt:-.4,pin:1,bite:4,shut:true}),fr(8,down)]},
    death:{frames:[fr(6,{...howl,pin:1,shut:true}),fr(6,{...down,shut:true}),fr(12,flat),...fade(fr(5,flat))]}
  };
}
export const whelp={name:'Lycan Whelp',cell:[128,96,62,76],base,draw:paint,anims};

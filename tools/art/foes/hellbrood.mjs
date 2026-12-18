// The Hellcoil and its Gallwings. Coordinates are relative to the floor,
// or to the flier's underside. All the articulation is rasterised offline.
import { Atlas } from '../px.mjs';
import { FOES_BEASTS as B } from '../palette.mjs';
import { Frame, grid, FG, INK, add, perp, f, bakeFamily, angles } from './_garrison.mjs';

const S=FG.black,G=FG.brass,V=FG.hex,I=B.tusk,E=B.ember;
const vec=a=>[Math.cos(a*Math.PI/180),Math.sin(a*Math.PI/180)];
function pen(L,q,u=[1,0],v=perp(u)){
  const at=(x,y)=>add(add(q,u,x),v,y);
  const fill=(c,...pts)=>L.poly(pts.map(t=>at(...t)),c);
  const line=(c,x,y,a,b)=>L.line(...at(x,y),...at(a,b),c);
  return {fill,line,at};
}
function sprite(draw){
  const F=new Frame(144,112,64,84);
  draw((q,paint)=>F.part(L=>paint(pen(L,F.P(q)),L,F.P(q)),{sep:INK}));
  F.finish({color:INK,selout:false});
  return F;
}
// Return the foot in an arc over eight frames, plant for the other eight.
// Successive legs start partway through the previous one's stride.
function legs(t){
  return sprite(part=>{
    for(const far of [true,false])for(const j of [0,1]){
      const k=(t+j*2+(far?8:0))%16;
      const x=Math.abs(8-k)-4,z=k<=8?0:Math.round(5*Math.sin((k-8)*Math.PI/8));
      const h=Math.round(x*.55),y=Math.round(-z*.55);
      part([-6+j*12+(far?5:0),-1],({fill,line})=>{
        fill(far?S[1]:G[1],[2,-22],[6,-18],[-4+h,-9+y],[x,-z],[-3+x,-z],[-9+h,-10+y]);
        fill(far?S[3]:G[3],[1,-21],[4,-19],[-5+h,-11+y],[-8+h,-10+y]);
        line(far?S[4]:G[5],1,-20,-7+h,-11+y);
        fill(far?S[2]:S[4],[-8+h,-11+y],[-4+h,-11+y],[-2+x,-2-z],[-6+h,-5+y]);
        line(far?S[3]:I[2],-8+h,-10+y,-3+x,-1-z);
        line(INK,-7+h,-7+y,-4+h,-8+y);
      });
    }
  });
}
function plate(style,open){
  return sprite(part=>{
    part([0,-29],({fill,line})=>{
      fill(S[1],[-15,-10],[-10,-14],[9,-14],[14,-9],[12,6],[5,13],[-7,12],[-14,5]);
      fill(B.vamp[2],[-13,0],[11,0],[10,7],[1,13],[-9,9]);
      for(let i=-10;i<=6;i+=5){
        line(E[2],i,4,i+1,8);
        line(E[4],i,5,i+1,7);
      }
      fill(S[3],[-16,-8],[-10,-14],[8,-14],[14,-10],[11,3],[5,9],[0,10],[-7,6],[-8,1],[-16,4]);
      fill(S[4],[-15,-9],[-9,-13],[8,-12],[11,-9],[1,-6],[-6,-5],[-15,1]);
      fill(S[5],[-14,-9],[-9,-13],[4,-12],[-6,-10],[-12,-5]);
      line(S[6],-14,-8,-10,-12);
      fill(S[2],[-9,-3],[-2,-6],[9,-8],[10,0],[5,7],[-2,7]);
      fill(G[2],[-12,-12],[-9,-15],[9,-15],[12,-11],[3,-12],[-3,-10]);
      line(G[5],-9,-14,8,-14);
      const bevel=[-7,0,-5,3][style];
      line(I[3],bevel,-14,bevel+4,-14);
      if(style===1||style===3){
        line(G[1],-1,-13,1,-12);
        line(S[2],-12,-7,-6,-11);
        line(S[6],-11,-6,-6,-9);
      }
      line(G[4],-9,-13,-4,-11);
      line(S[5],9,-9,7,-3);
      line(S[4],7,-2,4,5);
      if(open==null){
        if(style===1||style===3){
          // Broken ridges vent in narrow parallel slits, with exposed ribs
          // on the two terminal shields.
          for(const x of [-6,-1,4]){
            const y=-3-Math.floor((x+6)/5);
            fill(INK,[x,y],[x+3,y-1],[x-1,y+8],[x-2,y+6]);
            line(E[style===1?3:2],x+1,y+1,x-1,y+5);
            line(G[5],x-1,y,x+1,y-1);
            if(style===3)line(I[1],x-1,y+7,x+2,y+10);
          }
          line(S[5],-7,3,-2,7);
          line(G[3],4,5,9,0);
          return;
        }
        const l=style===0?6:3;
        fill(INK,[-8,-4],[4,-8],[2,2],[-2,l+2]);
        fill(E[2],[-6,-3],[2,-6],[-2,l]);
        line(E[4],-5,-3,1,-5);
        line(E[5],-4,-3,-2,-4);
        line(E[3],-3,-2,-2,l-2);
        line(G[4],-9,-4,-5,3);
        line(G[2],-5,4,0,9);
        line(S[6],-8,-6,2,-9);
        if(!style)line(G[5],4,6,9,0);
        else{
          fill(S[4],[-9,-4],[-1,1],[6,-4],[3,4],[0,7]);
          line(G[5],-7,-3,0,2);
          line(G[3],0,2,5,-3);
          line(I[2],-2,3,0,5);
        }
      }else{
        fill(G[3],[-11,-4],[-4,-10],[5,-10],[10,-5],[9,5],[1,12],[-8,7]);
        fill(INK,[-9,-4],[-4,-9],[4,-9],[8,-4],[7,4],[1,10],[-7,6]);
        fill(V[open+1],[-6,-4],[-1,-7],[5,-4],[4,3],[0,7],[-5,3]);
        fill(V[2],[-5,1],[-2,3],[3,1],[5,-2],[4,4],[0,7],[-4,4]);
        line(V[3],-3,2,2,2);
        line(V[5],-4,-3,-1,-5);
        line(I[3],-3,-3,-1,-4);
        line(V[5],1,-4,2,-3);
        for(const side of [-1,1]){
          const x=(1+open*2)*side;
          fill(S[4],[x,-7],[x+side*5,-5],[x+side*6,3],[x+side,6]);
          line(G[5],x,-6,x,3);
          line(S[6],x+side,-5,x+side*4,-3);
        }
      }
    });
  });
}
const skull=grid([
'.......66555544332',
'.....6554433444444332',
'...65543222111233445532',
'..55443211kkaaabbb2345432',
'.5443321kaabbccddee12344332',
'44332kkabccddeeffffedcba2332',
'4321kabccddeeeddcccbbaaaab332',
'321kabbccccbbbaakkkkrrrkkab32',
'21kaabbakkkrkkkkrRFFFrkkkabb2',
'21kabbakkrRFFrkkkrrrkkkabccbba',
'1kabccbakrrrkkkaaaabbbccdccbaa',
'1kabbcbbbaaaabbcccddedccbaakka',
'1kaabbbcccccccbaabbcccbakkka',
'21kaaaabbbbaakkkkaabbbacb',
'321kkkaabbakkrrkkkaaaakcb',
'4321kkkkkkrrrRRrrkkkkkkc',
'44321aakkrrrrrrrkkkk',
'233321bbaakkkkkkk',
],{...S,k:INK,a:G[1],b:G[3],c:G[4],d:G[5],e:I[2],f:I[3],r:E[2],R:E[4],F:E[5]});
function skullFrame({jaw=0,x=0,y=0,flash,slash}){
  return sprite(part=>{
    part([0,-24],({fill,line})=>{
      fill(S[2],[-7,-15],[14+x,-12+y],[19+x,8+y],[-2,13]);
      for(let i=0;i<3;i++)line(E[3],i*4,-7,i*4-2,9);
    });
    const q=[x,-30+y];
    part(q,({fill,line})=>{
      fill(B.vamp[1],[8,1],[23,4],[28,14+jaw],[10,16+jaw]);
      line(E[3],14,5,21,12+jaw);
      fill(G[2],[6,6],[17,11+jaw],[31,11+jaw],[37,5+jaw],[33,15+jaw],[18,18+jaw],[8,14]);
      line(G[4],13,14+jaw,26,16+jaw);
      fill(I[2],[26,13+jaw],[34,9+jaw],[42,1+jaw],[36,14+jaw],[30,16+jaw]);
      line(I[3],31,12+jaw,41,3+jaw);
      for(let i=0;i<3;i++)fill(I[2],[17+i*4,12+jaw],[19+i*4,8+jaw],[20+i*4,12+jaw]);
    });
    part(q,({fill,line},L,t)=>{
      L.blit(skull,t[0]-1,t[1]-10);
      if(flash)line(I[3],18,-2,25,-2);
      for(let i=0;i<2;i++){
        const h=5*i;
        fill(I[1],[23+h,1],[27+h,0],[31+h,10-i*3],[25+h,7-i*3]);
        line(I[3],24+h,2,30+h,9-i*3);
      }
      fill(G[2],[-3,-7],[-11,-13],[-16,-26],[-7,-19],[10,-15],[15,-8],[1,3]);
      fill(G[4],[-13,-22],[-4,-16],[8,-14],[12,-9],[4,-11],[-6,-12]);
      line(I[3],-14,-23,-6,-17);
      line(G[5],-5,-17,7,-15);
      fill(S[3],[-10,-14],[2,-9],[9,-10],[3,-4],[-3,-2]);
      line(S[6],-8,-13,2,-9);
      line(G[1],-5,-15,-7,-11);
      line(G[1],0,-13,-1,-9);
      fill(G[3],[2,0],[9,2],[11,9],[6,15],[-4,18],[2,10]);
      line(I[2],2,1,3,10);
      line(G[5],3,11,-3,17);
      line(G[1],4,5,7,8);
      line(G[5],10,-7,21,-10);
    });
    part(q,({fill,line})=>{
      fill(I[1],[15,-9],[21,-16],[23,-26+jaw],[25,-17],[23,-9]);
      line(I[3],17,-10,22,-18);
      line(G[2],19,-11,23,-12);
      line(G[4],26,-6,38,-13-jaw);
      line(G[5],38,-13-jaw,45,-11-jaw);
      line(E[4],45,-11-jaw,47,-10-jaw);
      if(slash){
        fill(E[3],[21,16],[46,5],[37,13]);
        line(E[5],35,11,47,5);
      }
    });
  });
}
function hook(k){
  return sprite(part=>part([0,-26],({fill,line})=>{
    const t=[0,2,3,1][k];
    fill(S[2],[5,-12],[-12,-13],[-25,-7],[-36,5],[-38,16],[-27,8],[-7,11],[5,5]);
    fill(S[4],[3,-12],[-14,-13],[-25,-6],[-30,0],[-15,-5],[1,-4]);
    line(S[6],-24,-6,-13,-12);
    for(let i=0;i<3;i++){
      const x=-7-i*8;
      line(INK,x,-10+i*3,x+5,6);
      line(G[4],x-1,-10+i*3,x+4,6);
      line(E[4],x-4,-4+i*3,x-3,i*2);
    }
    fill(G[3],[-11,-10],[-26,-15],[-34,-22-t],[-30,-11],[-18,-4]);
    line(I[3],-33,-21-t,-25,-14);
    line(G[5],-25,-14,-12,-10);
    fill(I[1],[-30,2],[-37,6],[-43,19-t],[-34,13]);
    line(I[3],-32,2,-41,16-t);
  }));
}
const face=grid([
'...5544432',
'.6543222221',
'5432abbcccbba',
'432abkkkggkkb',
'32abkgGWWggkb',
'21abkggggkkba',
'21aabkkkabbc',
'.21aabbcckac',
'..11abcak..c',
'.....ac....b',
'......cb',
],{...S,a:G[2],b:G[4],c:I[2],k:INK,g:V[3],G:V[4],W:V[5]});
const poses=[[152,127,100,69],[137,108,74,32],[119,78,41,15],[100,53,20,8],[86,38,14,5]];
function wasp({beat=0,curl=0,dy=0,recoil=0,burst=false}){
  let tip;
  const r=[recoil,-14+dy];
  const F=sprite(part=>{
    for(const far of [true,false]){
      const a=[-131,-157,-196,-224,-182,-144][beat]+(far?26:0);
      part(r,({at},L,q)=>{
        const {fill,line}=pen(L,q,vec(a));
        fill(far?S[3]:S[5],[0,0],[12,-5],[21,-4],[26,0],[18,3],[7,2]);
        fill(far?S[4]:S[6],[6,0],[13,-4],[21,-3],[24,-1],[15,0]);
        line(far?S[5]:I[3],5,1,23,0);
        line(S[3],8,1,17,-4);
        line(S[3],14,1,19,3);
        line(S[3],18,0,21,-3);
      });
    }
    let q=add(r,[-8,1]);
    for(const [i,a] of poses[curl].entries()){
      const u=vec(a);
      part(q,(_,L,t)=>{
        const {fill,line}=pen(L,t,u);
        fill(S[2],[-1,-3],[4,-3],[6,-1],[5,3],[0,3]);
        fill(i===2?V[3]:S[4],[0,-2],[5,-2],[4,1],[0,2]);
        line(i===2?V[5]:G[4],1,-2,1,2);
        if(i===3){
          fill(curl>=3?V[4]:I[1],[4,-2],[13,0],[5,2]);
          line(curl>=3?V[5]:I[3],5,-1,11,0);
          if(curl===4)line(V[5],11,-3,11,3);
        }
      });
      q=add(q,u,i===3?13:5);
    }
    tip=q.map(Math.round);
    part(r,({fill,line},L,t)=>{
      fill(S[2],[-13,-2],[-6,-6],[3,-5],[8,1],[-2,6],[-11,3]);
      fill(S[5],[-12,-2],[-6,-6],[1,-4],[-5,-2]);
      for(let i=-10;i<=-4;i+=4){
        line(G[5],i,-3,i+1,1);
        line(G[3],i+1,1,i,3);
      }
      for(let j=0;j<2;j++){
        const x=j*5;
        line(G[3],x,3,x-4,8);
        line(I[1],x-4,8,x-1+Math.floor(beat/2),11);
      }
      L.blit(face,t[0]+1,t[1]-6);
      line(G[4],7,-5,12,-11);
      line(G[5],12,-11,17,-12);
      if(burst)line(V[5],4,-3,15,-3);
    });
  });
  F.pts={tip};
  return F;
}
const clip=(...frames)=>({frames});
function wings(){
  const fly=Array.from({length:6},(_,beat)=>f(2,{beat,dy:beat<3?0:-1}));
  return {
    idle:{frames:fly,loop:true},
    shoot:clip(...Array.from({length:12},(_,i)=>f(2,{beat:i%6,curl:Math.min(4,i>>1),dy:-Math.min(5,i)})),
      f(3,{beat:0,curl:4,dy:-5,burst:true},{ev:'sting',pt:'tip'}),
      ...[3,2,1,0].map((curl,i)=>f(3,{beat:i+1,curl,recoil:-curl,dy:-curl}))),
    hurt:clip(f(5,{beat:3,recoil:-4,curl:1}),f(6,{beat:4,recoil:-2}),fly[0]),
    death:clip(f(4,{beat:2,curl:4,burst:true}),f(5,{beat:1,curl:3,dy:4}),f(5,{beat:3,curl:1,dy:15})),
  };
}
function head(){
  return {
    idle:{loop:true,frames:[0,2,4,3,1].map(jaw=>f(6,{jaw,y:jaw>>1}))},
    bite:clip(f(6,{x:-2,jaw:4}),f(7,{x:-4,jaw:7,y:-2}),f(14,{x:-5,jaw:10,y:-3,flash:true}),
      f(2,{x:5,jaw:7}),f(4,{x:13,slash:true},{hit:[137,-33,54,22]}),
      f(4,{x:12,jaw:1},{hit:[137,-33,54,22]}),f(6,{x:6,jaw:2}),f(8,{})),
    hurt:clip(f(4,{x:-6,jaw:6,y:-3}),f(4,{x:-4,jaw:3}),f(4,{})),
    death:clip(f(5,{x:3,jaw:7,y:-4}),f(5,{x:4,y:4}),f(46,{x:5,y:10})),
  };
}
export function bake(){
  const b=bakeFamily('hb',{hellcoil:{anims:head,draw:skullFrame},gallwing:{anims:wings,draw:wasp}},new Atlas(1024),{
    shots:{venom:angles(8,(L,q,u)=>{
      const {fill,line}=pen(L,q,u);
      fill(V[2],[-9,0],[-1,-4],[3,-3],[5,0],[2,4],[-2,3]);
      fill(V[4],[-6,0],[0,-3],[3,-1],[1,2]);
      line(V[5],0,-2,2,-1);
    },24)},
  });
  function put(key,F){b.atlas.add(key,F.img,{ox:F.ox,oy:F.oy});}
  for(let i=0;i<16;i++)put('legs'+i,legs(i));
  for(let i=0;i<4;i++){
    put('hook'+i,hook(i));
    put('sac'+i,plate(0,i));
  }
  for(let i=0;i<4;i++)put('plate'+i,plate(i));
  for(let i=0;i<3;i++){
    put('ruin'+i,sprite(part=>part([0,-12+i*4],({fill,line})=>{
      fill(S[3],[-11,0],[-6,-16+i*6],[4,-9+i*3],[9,-12+i*5],[12,2],[4,10-i*4],[-8,8-i*4]);
      line(G[5],-11,0,-6,-16+i*6);
      fill(S[4],[-10,0],[-6,-15+i*6],[-2,-6+i*2],[-5,1]);
      fill(INK,[-6,-5+i*2],[3,-4+i*2],[1,6-i*3]);
      line(E[4],-4,-4+i*2,1,-2+i*2);
      line(E[2],1,-2+i*2,1,4-i*2);
      line(G[4],-8,-10+i*4,-1,-8+i*4);
      line(G[3],4,6-i*3,10,1);
      line(I[2],6,3-i*2,9,0);
      line(S[6],4,-9+i*3,9,-12+i*5);
    })));
  }
  return b;
}

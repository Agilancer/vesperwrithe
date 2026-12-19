// The Hellcoil and its Gallwings. Coordinates are relative to the floor,
// or to the flier's underside. All the articulation is rasterised offline.
//
// The Hellcoil is drawn in pieces by src/foes/hellbrood.js: eleven tergites
// on a 24 px pitch (plate / heat / sac), a leg frame under each (sixteen
// phases, a planted claw tracks the floor a pixel a phase), the tail's
// cerci (hook) and the head, which is the kind's own clips. The top row of
// every tergite is the deck he rides (44 px up): nothing stands proud of it.
import { Atlas } from '../px.mjs';
import { FOES_BEASTS as B } from '../palette.mjs';
import { Frame, grid, FG, INK, add, perp, f, bakeFamily, angles, ribbon, ikp, metal, flat, smear } from './_garrison.mjs';

const S=FG.black,G=FG.brass,V=FG.hex,I=B.tusk,E=B.ember,M=B.vamp,W=B.wingGlass;
const vec=a=>[Math.cos(a*Math.PI/180),Math.sin(a*Math.PI/180)];
const bez=(a,c,b,n=8)=>Array.from({length:n+1},(_,i)=>{const t=i/n,s=1-t;return [s*s*a[0]+2*s*t*c[0]+t*t*b[0],s*s*a[1]+2*s*t*c[1]+t*t*b[1]];});
const taper=(n,a,b)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);
const whip=(line,pts,c0,c1)=>pts.slice(1).forEach((p,i)=>line(i*2<pts.length-1?c0:c1,...pts[i],...p));
// one shader up to `at` px along a strip, another beyond it (a brass limb ending in bone)
const two=(p,q,at)=>(s,u,...r)=>(u<at?p:q)(s,u,...r);
function pen(L,q,u=[1,0],v=perp(u)){
  const at=(x,y)=>add(add(q,u,x),v,y);
  const fill=(c,...pts)=>L.poly(pts.map(t=>at(...t)),c);
  const line=(c,x,y,a,b)=>L.line(...at(x,y),...at(a,b),c);
  const tube=(pts,ws,sh,o)=>ribbon(L,pts.map(t=>at(...t)),ws,sh,o);
  return {fill,line,tube,at};
}
function sprite(draw){
  const F=new Frame(144,112,64,84);
  draw((q,paint)=>F.part(L=>paint(pen(L,F.P(q)),L,F.P(q)),{sep:INK}));
  F.finish({color:INK,selout:false});
  return F;
}
// ------------------------------------------------------------------ the legs
// Return the claw in an arc over eight frames, plant it for the other eight.
// Successive legs start partway through the previous one's stride. A leg is
// a brass thigh raked back to a knuckled knee and a black shin down to a
// bone claw; the far rank is the same leg in shadow.
function legs(t){
  return sprite(part=>{
    for(const far of [true,false])for(const j of [0,1]){
      const k=(t+j*2+(far?8:0))%16;
      const x=Math.abs(8-k)-4,z=k<=8?0:Math.round(6*Math.sin((k-8)*Math.PI/8));
      part([-6+j*12+(far?5:0),0],({fill,line,tube})=>{
        const hip=[1,-21],foot=[x-1,-2-z],knee=ikp(hip,foot,11,13,1).mid.map(Math.round);
        tube([hip,knee],[5,4],far?flat(S,2):metal(G,{base:3}));
        tube([knee,foot],[4,2],far?flat(S,1):flat(S,4));
        if(!far){
          line(S[6],knee[0],knee[1]+2,foot[0]-1,foot[1]-3);
          fill(G[5],[knee[0]-2,knee[1]-1],[knee[0],knee[1]-2],[knee[0]+1,knee[1]],[knee[0]-1,knee[1]+1]);
        }
        // the claw: two pixels of bone hooked forward, its sole on the floor
        fill(far?I[0]:I[2],[foot[0]-1,foot[1]-1],[foot[0]+1,foot[1]-1],[foot[0]+3,foot[1]+2],[foot[0]-1,foot[1]+2]);
        if(!far)line(I[3],foot[0],foot[1]-1,foot[0]+1,foot[1]);
      });
    }
  });
}
// ------------------------------------------------------------------ the tergites
// One armoured arc of the back, lit from the upper front: a brass keel along
// the deck, a brass-bound trailing edge (the next plate laps the leading
// one), a spur off the flank, and under it the soft pleura breathing ember
// through its gills. `hot` is the same plate with its fires drawn up (the
// tell that runs down the body before a bite).
function shell({fill,line},style,hot){
  const e=i=>E[Math.min(5,i+(hot?1:0))];
  fill(M[1],[-13,1],[12,1],[11,8],[3,14],[-8,11],[-13,6]);
  fill(M[2],[-12,1],[11,1],[9,6],[2,11],[-7,8]);
  fill(M[3],[-11,2],[-2,2],[-5,6],[-10,5]);
  for(let i=-10;i<=6;i+=5){
    line(e(2),i,4,i+1,9);
    line(e(4),i,5,i+1,7);
  }
  fill(S[1],[-16,-8],[-10,-14],[9,-14],[14,-9],[13,2],[6,9],[0,10],[-7,7],[-13,3],[-16,-1]);
  fill(S[2],[-16,-8],[-10,-14],[9,-14],[14,-9],[12,1],[5,7],[0,8],[-7,5],[-12,1],[-16,-2]);
  fill(S[3],[-16,-8],[-10,-14],[8,-14],[13,-10],[10,-2],[4,3],[-3,3],[-9,0],[-16,-3]);
  fill(S[4],[-15,-9],[-9,-13],[8,-12],[11,-9],[5,-5],[-3,-3],[-9,-4],[-15,-4]);
  fill(S[5],[-14,-9],[-9,-13],[4,-12],[-2,-10],[-8,-8],[-13,-6]);
  line(S[6],-14,-8,-10,-12);
  line(S[6],-8,-11,-3,-11);
  // the keel: its top row is the deck
  fill(G[2],[-12,-12],[-9,-15],[9,-15],[12,-11],[3,-12],[-3,-10]);
  line(G[5],-9,-14,8,-14);
  line(G[4],-9,-13,-4,-11);
  const bevel=[-7,0,-5,3][style];
  line(I[3],bevel,-14,bevel+4,-14);
  // the bound trailing edge
  line(G[4],-13,-12,-16,-7);
  line(G[3],-16,-6,-16,-3);
  line(G[2],-15,-2,-12,2);
  line(S[5],9,-9,7,-3);
  line(S[4],7,-2,4,5);
  // the flank spur, raked back over the legs
  if(style===0||style===2){
    fill(G[3],[-8,2],[-13,2],[-19,10],[-16,10],[-10,6]);
    line(G[5],-9,2,-13,3);
    line(I[2],-15,6,-18,10);
    line(I[3],-18,9,-19,10);
  }else{
    fill(G[2],[-8,2],[-13,2],[-13,7],[-10,5]);
    line(G[4],-9,2,-13,3);
  }
  return e;
}
function plate(style,open,hot){
  return sprite(part=>{
    part([0,-29],pen=>{
      const {fill,line}=pen,e=shell(pen,style,hot),ink=hot?E[0]:INK;
      if(open==null){
        if(style===1||style===3){
          // Broken ridges vent in narrow parallel slits, with exposed ribs
          // on the two terminal shields.
          for(const x of [-6,-1,4]){
            const y=-3-Math.floor((x+6)/5);
            fill(ink,[x,y],[x+3,y-1],[x-1,y+8],[x-2,y+6]);
            line(e(style===1?3:2),x+1,y+1,x-1,y+5);
            if(hot)line(e(4),x+1,y+1,x,y+3);
            line(G[5],x-1,y,x+1,y-1);
            if(style===3)line(I[1],x-1,y+7,x+2,y+10);
          }
          line(S[5],-7,3,-2,7);
          line(G[3],4,5,9,0);
          if(style===3){
            // the heavier gorget of the first and the last shield
            line(G[3],-12,-9,-14,-5);
            line(G[5],8,-11,11,-8);
            line(G[4],11,-7,10,-3);
          }
          return;
        }
        if(style===0){
          // the furnace port: a slanted almond under a brass lid
          fill(ink,[-9,-3],[-3,-9],[4,-9],[7,-5],[2,3],[-5,3]);
          fill(e(1),[-7,-3],[-2,-8],[4,-8],[6,-5],[1,2],[-4,2]);
          fill(e(2),[-6,-3],[-2,-7],[3,-7],[5,-5],[1,1],[-4,1]);
          fill(e(3),[-4,-3],[-1,-6],[3,-6],[3,-4],[0,0],[-3,0]);
          fill(e(4),[-2,-3],[0,-5],[2,-5],[2,-3],[0,-1]);
          line(E[5],0,-4,1,-5);
          line(G[5],-9,-4,-3,-10);
          line(G[4],-3,-10,4,-10);
          line(G[2],-5,4,2,4);
          line(S[6],3,3,6,-2);
        }else{
          // twin ports under a chevron
          for(const cx of [-6,2]){
            fill(ink,[cx-3,-4],[cx,-8],[cx+3,-5],[cx+1,2],[cx-1,2]);
            fill(e(2),[cx-2,-4],[cx,-7],[cx+2,-5],[cx,1]);
            fill(e(3),[cx-1,-4],[cx,-6],[cx+1,-4],[cx,-1]);
            line(e(4),cx,-5,cx,-3);
            line(G[5],cx-3,-5,cx,-9);
            line(G[3],cx,-9,cx+3,-6);
          }
          line(I[2],-2,3,0,5);
          line(G[2],-9,4,-4,6);
        }
      }else{
        // the brood cell: a grub curled behind brass shutters
        fill(G[3],[-11,-4],[-4,-10],[5,-10],[10,-5],[9,5],[1,12],[-8,7]);
        line(G[5],-11,-4,-4,-10);
        line(G[5],-4,-10,5,-10);
        line(G[1],9,5,1,12);
        fill(INK,[-9,-4],[-4,-9],[4,-9],[8,-4],[7,4],[1,10],[-7,6]);
        fill(V[open?open+1:0],[-7,-4],[-3,-8],[4,-8],[7,-4],[6,3],[1,9],[-6,5]);
        fill(V[Math.min(5,open+2)],[-5,-3],[-1,-6],[4,-4],[4,2],[0,6],[-4,3]);
        fill(V[open+1],[-2,-2],[1,-3],[2,1],[0,3],[-2,1]);
        line(V[Math.min(5,open+3)],-4,-3,-1,-5);
        line(V[5],2,-3,3,-1);
        line(I[3],-3,-2,-2,-3);
        line(INK,1,-1,1,0);
        for(const side of [-1,1]){
          const x=(1+open*2)*side;
          fill(S[4],[x,-8],[x+side*5,-6],[x+side*6,3],[x+side,7]);
          fill(S[side<0?5:3],[x+side,-7],[x+side*4,-5],[x+side*4,-1],[x+side,0]);
          line(G[5],x,-7,x,4);
          line(S[6],x+side,-6,x+side*4,-4);
        }
      }
    });
  });
}
// a tergite breaking: split along its keel, its fire going out, the ribs of the flank laid bare
function ruin(i){
  return sprite(part=>part([0,-12+i*4],({fill,line})=>{
    fill(M[1],[-9,2],[8,2],[6,9-i*3],[-6,9-i*3]);
    fill(S[2],[-11,0],[-6,-16+i*6],[4,-9+i*3],[9,-12+i*5],[12,2],[4,10-i*4],[-8,8-i*4]);
    fill(S[3],[-11,0],[-6,-16+i*6],[3,-9+i*3],[2,-1],[-6,3]);
    fill(S[4],[-10,0],[-6,-15+i*6],[-2,-6+i*2],[-5,1]);
    line(S[6],-9,-3+i,-6,-14+i*6);
    line(G[5],-11,0,-7,-13+i*5);
    fill(INK,[-6,-5+i*2],[3,-4+i*2],[1,6-i*3]);
    line(E[3-i],-4,-4+i*2,1,-2+i*2);
    line(E[Math.max(0,2-i)],1,-2+i*2,1,4-i*2);
    line(G[4],-8,-10+i*4,-1,-8+i*4);
    line(G[3],4,6-i*3,10,1);
    line(S[5],4,-9+i*3,9,-12+i*5);
    line(S[6],7,-10+i*4,9,-12+i*5);
    for(const x of [-3,2,7]){
      line(I[1],x,7-i*3,x+2,3-i);
      line(I[2],x+2,3-i,x+3,2-i);
    }
  }));
}
// ------------------------------------------------------------------ the tail
// Two last, lesser shields and the cerci: a brass sickle reared over the back
// and a darker one trailed low, both tipped in bone, swaying as it walks.
function hook(k){
  return sprite(part=>{
    const t=[0,2,3,1][k];
    part([0,-26],({tube,line})=>{
      tube(bez([-24,4],[-37,5],[-46,18-t]),taper(8,6,1.4),two(flat(S,3),flat(I,1),24));
      line(S[5],-27,2,-36,5);
    });
    part([0,-26],({fill,line})=>{
      fill(S[2],[-14,-10],[-24,-8],[-31,-2],[-30,5],[-22,8],[-14,7]);
      fill(S[4],[-14,-10],[-24,-8],[-30,-2],[-22,-3],[-14,-4]);
      line(S[6],-24,-7,-18,-9);
      line(G[4],-27,-5,-31,-1);
      line(G[2],-31,0,-30,4);
      line(E[3],-22,1,-21,5);
      line(M[3],-26,2,-25,5);
    });
    part([0,-26],({fill,line})=>{
      fill(M[2],[4,3],[-12,3],[-14,9],[-4,11],[4,9]);
      line(E[3],-9,5,-8,9);
      line(E[3],-3,5,-2,9);
      fill(S[2],[6,-15],[-8,-14],[-17,-9],[-21,-1],[-17,6],[-6,8],[6,7]);
      fill(S[3],[6,-15],[-8,-14],[-17,-9],[-19,-2],[-8,1],[6,1]);
      fill(S[4],[6,-14],[-8,-13],[-16,-9],[-16,-5],[-6,-7],[6,-7]);
      fill(S[5],[2,-13],[-8,-13],[-15,-9],[-8,-10]);
      line(S[6],-15,-9,-9,-12);
      fill(G[2],[6,-15],[-7,-15],[-11,-12],[-3,-12],[6,-12]);
      line(G[5],-7,-14,5,-14);
      line(G[4],-17,-8,-21,-2);
      line(G[3],-21,-1,-18,4);
      line(G[2],-17,5,-12,7);
    });
    part([0,-26],({tube,line,fill})=>{
      const c=bez([-22,-3],[-39,-4],[-39,-25-t]);
      tube(c,taper(8,7,1.4),two(metal(G,{base:3}),flat(I,2),27));
      line(G[6],-25,-6,-33,-7);
      line(I[3],-39,-18-t,-39,-24-t);
      fill(G[5],[-23,-6],[-20,-4],[-21,-1],[-24,-2]);
    });
  });
}
// ------------------------------------------------------------------ the head
const SKULL=[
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
];
const skullOf=eyes=>grid(SKULL,{...S,k:INK,a:G[1],b:G[3],c:G[4],d:G[5],e:I[2],f:I[3],...eyes});
// its eyes as they burn, as a blow whites them out, and gone to coals
const skulls={live:skullOf({r:E[2],R:E[4],F:E[5]}),stung:skullOf({r:E[4],R:E[5],F:I[3]}),dead:skullOf({r:M[0],R:M[1],F:M[2]})};
// the neck is three gorget rings that close up as it draws back and open on raw flesh as it lunges
function skullFrame({jaw=0,x=0,y=0,flash,slash,glow,eyes='live',ant=0}){
  const dead=eyes==='dead';
  return sprite(part=>{
    part([0,-24],({fill,line})=>{
      if(dead){
        fill(M[1],[2,-10+y],[12+x,-10+y],[14+x,7+y],[3,9+y]);
        line(M[3],4,-8+y,3,6+y);
        return;
      }
      fill(M[1],[-8,-14],[13+x,-11+y],[17+x,8+y],[-3,12]);
      fill(M[2],[-8,-13],[13+x,-10+y],[14+x,-1+y],[-6,1]);
      if(x>3)for(let i=0;i<3;i++){
        const cx=Math.round(2+(x+6)*i/3);
        line(E[2],cx,-6,cx-1,7);
        line(E[4],cx,-3,cx,3);
      }
      for(let k=0;k<3;k++){
        const tt=(k+.6)/3.2,cx=Math.round(-7+(x+15)*tt),cy=Math.round(y*tt);
        fill(S[1],[cx-3,-15+cy+k],[cx+3,-14+cy+k],[cx+5,-2+cy],[cx+4,9+cy-k],[cx-3,12+cy-k]);
        fill(S[3],[cx-3,-15+cy+k],[cx+3,-14+cy+k],[cx+5,-2+cy],[cx+3,3+cy],[cx-3,4+cy]);
        fill(S[4],[cx-2,-14+cy+k],[cx+3,-13+cy+k],[cx+4,-5+cy],[cx-2,-6+cy]);
        line(S[6],cx-2,-14+cy+k,cx+2,-13+cy+k);
        line(G[5],cx+4,-11+cy,cx+5,-4+cy);
        line(G[3],cx+5,-3+cy,cx+4,7+cy-k);
      }
    });
    const q=[x,-30+y];
    part(q,({fill,line})=>{
      // the far antenna and the gape
      whip(line,bez([22,-9],[29,-21-jaw-ant],[40,-17-jaw+ant],6),G[2],G[3]);
      fill(M[1],[8,1],[23,4],[28,14+jaw],[10,16+jaw]);
      line(E[3],14,5,21,12+jaw);
      if(glow){
        fill(E[2],[11,5],[23,6],[26,13+jaw],[12,14+jaw]);
        fill(E[3],[13,6],[22,7],[24,12+jaw],[14,13+jaw]);
        fill(E[4],[15,7],[21,8],[22,11+jaw],[16,12+jaw]);
        line(E[5],17,9,20,10+(jaw>>1));
      }
      fill(G[2],[6,6],[17,11+jaw],[31,11+jaw],[37,5+jaw],[33,15+jaw],[18,18+jaw],[8,14]);
      line(G[4],13,14+jaw,26,16+jaw);
      line(G[1],9,14,18,18+jaw);
      line(G[5],18,12+jaw,29,12+jaw);
      // the tusk off the chin: three tones of bone, the venom groove lit when it means to bite
      fill(I[2],[26,13+jaw],[34,9+jaw],[43,0+jaw],[37,14+jaw],[30,16+jaw]);
      fill(I[3],[29,11+jaw],[34,9+jaw],[43,0+jaw],[38,8+jaw],[33,12+jaw]);
      line(I[1],29,16+jaw,36,14+jaw);
      line(I[1],37,13+jaw,40,7+jaw);
      if(glow)line(E[4],31,14+jaw,37,11+jaw);
      for(let i=0;i<3;i++){
        fill(I[2],[17+i*4,12+jaw],[19+i*4,7+jaw],[20+i*4,12+jaw]);
        line(I[3],19+i*4,8+jaw,19+i*4,10+jaw);
      }
    });
    part(q,({fill,line},L,t)=>{
      L.blit(skulls[eyes],t[0]-1,t[1]-10);
      for(let i=0;i<2;i++){
        const h=5*i;
        fill(I[1],[23+h,1],[27+h,0],[31+h,10-i*3],[25+h,7-i*3]);
        line(I[3],24+h,2,30+h,9-i*3);
      }
      fill(G[2],[-3,-7],[-11,-13],[-16,-26],[-7,-19],[10,-15],[15,-8],[1,3]);
      fill(G[4],[-13,-22],[-4,-16],[8,-14],[12,-9],[4,-11],[-6,-12]);
      line(I[3],-14,-23,-6,-17);
      line(G[5],-5,-17,7,-15);
      line(G[6],-15,-25,-12,-21);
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
    part(q,({fill,line,at},L)=>{
      fill(I[1],[15,-9],[21,-16],[23,-26+jaw],[25,-17],[23,-9]);
      line(I[3],17,-10,22,-18);
      line(I[3],22,-19,23,-24+jaw);
      line(G[2],19,-11,23,-12);
      // the near antenna: a jointed whip with a coal at its tip
      whip(line,bez([26,-6],[35,-17-jaw-ant],[45,-11-jaw+ant],6),G[4],G[5]);
      line(G[3],27,-5,31,-9-(jaw>>1));
      if(!dead){
        line(E[4],45,-11-jaw+ant,47,-10-jaw+ant);
        line(E[5],47,-10-jaw+ant,47,-10-jaw+ant);
      }
      if(flash){
        // the glint on the tusk's point
        const gx=43,gy=jaw;
        line(E[4],gx-4,gy,gx+4,gy);
        line(E[4],gx,gy-4,gx,gy+4);
        line(I[3],gx-2,gy,gx+2,gy);
        line(I[3],gx,gy-2,gx,gy+2);
      }
      if(slash){
        // the snap: a hard crescent where the tusk came up, white at its head
        smear(L,bez([20,19],[44,19],[44,0],10).map(p=>at(...p)),taper(10,2,9),[E[1],E[2],E[4],I[3]]);
      }
    });
  });
}
// ------------------------------------------------------------------ the Gallwing
const FACE=[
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
];
const faceOf=eyes=>grid(FACE,{...S,a:G[2],b:G[4],c:I[2],k:INK,...eyes});
const faces={live:faceOf({g:V[3],G:V[4],W:V[5]}),stung:faceOf({g:V[4],G:V[5],W:V[5]}),dead:faceOf({g:S[2],G:S[3],W:S[3]})};
const poses=[[152,127,100,69],[137,108,74,32],[119,78,41,15],[100,53,20,8],[86,38,14,5]];
// a pane of wing glass on its own axis: bright along the leading edge, dark veins, one cell catching the light
function pane(L,q,a,far,hind){
  const u=vec(a),{fill,line}=pen(L,q,u,[u[1],-u[0]]),d=far?1:0;
  if(hind){
    fill(W[1-d],[0,0],[7,-3],[15,-3],[20,0],[13,4],[5,3]);
    if(!far)fill(W[2],[4,-1],[8,-2],[15,-2],[17,0],[9,1]);
    line(W[3-d],2,-1,7,-3);
    line(W[3-d],7,-3,15,-3);
    line(far?S[3]:W[0],5,1,16,1);
    return;
  }
  fill(W[1-d],[0,0],[8,-4],[19,-6],[27,-3],[29,1],[22,4],[9,3]);
  fill(W[2-d],[4,-1],[10,-4],[19,-5],[26,-2],[20,-1],[10,0]);
  if(!far)fill(W[3],[13,-4],[19,-5],[24,-3],[18,-2]);
  line(W[4-d],2,-1,9,-5);
  line(W[4-d],9,-5,19,-6);
  line(W[3-d],19,-6,27,-3);
  const vein=far?S[3]:W[0];
  line(vein,5,1,24,1);
  line(vein,13,1,17,-4);
  line(vein,19,1,23,3);
  if(!far)line(W[4],24,-1,27,0);
}
function wasp({beat=0,curl=0,dy=0,recoil=0,burst=false,eyes='live',shock=false,torn=false}){
  let tip;
  const r=[recoil,-14+dy],ang=[-131,-157,-196,-224,-182,-144][beat];
  const F=sprite(part=>{
    // the far wings, and the far legs hanging
    if(!torn)part(r,(_,L,q)=>{
      pane(L,add(q,[-3,-4]),ang+48+(shock?30:0),true,true);
      pane(L,add(q,[-2,-5]),ang+26+(shock?30:0),true);
    });
    part(r,({line})=>{
      for(const x of [-1,3]){
        const s=shock?-3:0;
        line(S[3],x,3,x-2+s,7);
        line(S[2],x-2+s,7,x-1+s,9);
      }
    });
    // the gaster: four beads tapering to the sting, the venom gland lit as it curls to fire
    let q=add(r,[-8,1]);
    const wd=[9,11,9,6],ln=[5,6,5,4];
    for(const [i,a] of poses[curl].entries()){
      const u=vec(a),n=add(q,u,ln[i]);
      part(q,(_,L,t)=>{
        const {fill,line,tube}=pen(L,t,u);
        // black beads hooped in brass; the third is the venom gland, and it lights as the tail curls to fire
        const lit=i===2&&curl>=2;
        tube([[0,0],[ln[i],0]],[wd[i],wd[i]-1],lit?metal(V,{base:Math.min(3,curl)}):metal(S,{base:3}));
        const h=wd[i]>>1;
        fill(G[4],[-1,-h+1],[1,-h+1],[1,0],[-1,0]);
        fill(G[2],[-1,0],[1,0],[1,h-1],[-1,h-1]);
        line(G[5],-1,-h+1,0,-h+1);
        if(i===2&&!lit){
          fill(V[1+curl],[2,-2],[4,-2],[4,2],[2,2]);
          line(V[2+curl],3,-1,3,0);
        }
        if(i===3){
          tube([[3,0],[13,0]],[4,1.2],flat(I,curl>=3?2:1));
          line(I[3],5,-1,10,0);
          if(curl>=3)line(V[5],10,0,13,0);
          if(curl>=2)line(V[4],4,1,7,1);
        }
      });
      q=add(q,u,i===3?13:5);
    }
    tip=q.map(Math.round);
    part(r,({fill,line,tube},L,t)=>{
      // the thorax: black plate under brass bands, lit from the upper front
      tube([[-8,0],[2,-1]],[11,10],metal(S,{base:3}));
      fill(S[5],[-10,-3],[-6,-6],[1,-5],[-4,-3]);
      line(S[6],-9,-4,-6,-6);
      for(let i=-9;i<=-3;i+=3){
        line(G[5],i,-4,i+1,-1);
        line(G[3],i+1,0,i,3);
      }
      // three near legs, tucked in flight, thrown wide when struck
      for(let j=0;j<3;j++){
        const x=-3+j*3,s=shock?j*2-4:0,k=beat>>1,d=shock?2:0;
        line(G[4],x,3,x-2+s,6+d);
        line(G[2],x-2+s,6+d,x+s+(k&1),8+d+(j&1));
        line(I[2],x+s+(k&1),8+d+(j&1),x+1+s+(k&1),9+d+(j&1));
      }
      L.blit(faces[eyes],t[0]+1,t[1]-6);
      line(G[4],7,-5,12,-11);
      line(G[5],12,-11,17,-12);
      line(G[3],9,-5,14,-9);
      if(burst)line(V[5],4,-3,15,-3);
    });
    // the near wings over the back
    part(r,(_,L,q)=>{
      if(torn){
        // one pane left, hanging broken
        pane(L,add(q,[-3,-4]),-205,false,true);
        return;
      }
      pane(L,add(q,[-4,-4]),ang+22,false,true);
      pane(L,add(q,[-3,-5]),ang,false);
    });
    if(curl>=3&&!torn)part([0,0],(_,L,o)=>{
      // the bead of venom gathering on the point, and the spit as it lets go
      const {fill,line}=pen(L,add(o,tip));
      if(burst){
        line(V[3],-5,0,5,0);
        line(V[3],0,-5,0,5);
        line(V[3],-3,-3,3,3);
        line(V[3],-3,3,3,-3);
        fill(V[4],[-2,-2],[2,-2],[2,2],[-2,2]);
        fill(V[5],[-1,-1],[1,-1],[1,1],[-1,1]);
      }else{
        const b=curl-1;
        fill(V[3],[0,-b],[b+1,0],[0,b+1],[-b,0]);
        fill(V[4],[0,-1],[2,0],[0,2],[-1,0]);
        fill(V[5],[0,0],[1,0],[1,1],[0,1]);
      }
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
    hurt:clip(f(5,{beat:3,recoil:-4,curl:1,eyes:'stung',shock:true}),f(6,{beat:4,recoil:-2,shock:true}),fly[0]),
    death:clip(f(4,{beat:2,curl:4,burst:true,eyes:'stung',shock:true}),f(5,{beat:1,curl:3,dy:4,eyes:'dead',torn:true,shock:true}),
      f(5,{beat:3,curl:1,dy:15,eyes:'dead',torn:true,shock:true})),
  };
}
function head(){
  return {
    idle:{loop:true,frames:[0,2,4,3,1].map((jaw,i)=>f(6,{jaw,y:jaw>>1,ant:[0,1,2,1,0][i]}))},
    bite:clip(f(6,{x:-2,jaw:4,y:-1}),f(7,{x:-5,jaw:8,y:-4,glow:true,ant:2}),f(14,{x:-7,jaw:11,y:-6,flash:true,glow:true,ant:3}),
      f(2,{x:5,jaw:7,glow:true}),f(4,{x:13,slash:true},{hit:[137,-33,54,22]}),
      f(4,{x:12,jaw:1},{hit:[137,-33,54,22]}),f(6,{x:6,jaw:2,ant:1}),f(8,{})),
    hurt:clip(f(4,{x:-8,jaw:8,y:-5,eyes:'stung',ant:4}),f(4,{x:-4,jaw:4,y:-1,ant:-2}),f(4,{})),
    death:clip(f(5,{x:3,jaw:9,y:-6,eyes:'stung',ant:4}),f(5,{x:4,y:4,jaw:5,eyes:'dead',ant:-3}),f(46,{x:5,y:10,jaw:3,eyes:'dead',ant:-6})),
  };
}
// a gobbet of venom, flying point first: a white-green heart, a dark rind, drops torn off behind it
function gob(b){
  return angles(8,(L,q,u)=>{
    const {fill,line}=pen(L,q,u);
    if(b){
      fill(V[2],[-12,-2],[-10,-2],[-10,0],[-12,0]);
      fill(V[3],[-8,1],[-6,1],[-6,3],[-8,3]);
      fill(V[1],[-6,0],[-2,-5],[3,-5],[6,-2],[6,2],[3,4],[-2,4]);
      fill(V[3],[-4,0],[-1,-4],[3,-4],[5,-2],[5,1],[3,3],[-1,3]);
      fill(V[4],[-2,-1],[0,-3],[3,-3],[4,-1],[3,2],[0,2]);
      fill(V[5],[1,-2],[3,-2],[3,0],[1,0]);
    }else{
      fill(V[2],[-11,0],[-9,0],[-9,2],[-11,2]);
      fill(V[1],[-8,0],[-2,-4],[3,-4],[6,-2],[6,2],[3,5],[-2,4]);
      fill(V[3],[-6,0],[-1,-3],[3,-3],[5,-1],[5,2],[3,4],[-1,3]);
      fill(V[4],[-2,0],[0,-2],[3,-2],[4,0],[3,3],[0,3]);
      fill(V[5],[1,-1],[3,-1],[3,1],[1,1]);
    }
  },28);
}
export function bake(){
  const b=bakeFamily('hb',{hellcoil:{anims:head,draw:skullFrame},gallwing:{anims:wings,draw:wasp}},new Atlas(1024),{
    shots:{venom:gob(0)},
  });
  function put(key,F){b.atlas.add(key,F.img,{ox:F.ox,oy:F.oy});}
  for(let i=0;i<16;i++)put('legs'+i,legs(i));
  // the gobbet's second picture (the shot flickers between the two); `gob<angle>`
  gob(1).forEach((g,i)=>b.atlas.add('gob'+i,g.img,{ox:g.ox,oy:g.oy}));
  for(let i=0;i<4;i++){
    put('hook'+i,hook(i));
    put('sac'+i,plate(0,i));
    put('plate'+i,plate(i));
    put('heat'+i,plate(i,null,true));
  }
  for(let i=0;i<3;i++)put('ruin'+i,ruin(i));
  return b;
}

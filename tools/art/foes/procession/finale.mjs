// The giant exists on two planes. Its distant head rises behind the actual
// plaza. Each knuckle on this plane follows its own 3-link curve.
import {studio,at,along,dir,add,ikp,R,sin,cos,abs,M,INK,S,K,G,A,W,B,V,T,O,F,C,H,L,J,P,Y,HERO} from './kit.mjs';
import {lungeFoot} from './timing.mjs';
import {angOf} from '../../bosses/_forge.mjs';
const wood=M.birch??A,lit=[...C.slice(0,4),...F.slice(-3)], hide=[...L.slice(0,3),...Y.slice(-3)];
const palm=[[-31,9],[-34,-7],[-22,-26],[-16,-31],[-9,-31],[0,-36],[13,-32],[24,-23],[29,-9],[26,5],[14,18],[1,26],[-17,25]];
const knuckle=[[-9,-3],[-4,-8],[4,-8],[10,-2],[7,6],[-3,9],[-10,4]];
const talon=[[0,-6],[15,-5],[23,1],[26,7],[14,4],[3,5]];
const diamond=[[-5,0],[0,-8],[6,0],[0,9]];
function giant(k,f){
 const p=studio(k,f),{cut,line,stem,gem,link,trail,hit,finish}=p;
 const {a,j,fire:s,load:b,hurt,dodge,death,second,atk}=f;
 // A third of the fist's weight follows a key behind the wrist.
 const lag=f.atk>=0?[0,0,0,0,0,-.14,-.61,-.24,.08,.19,.33,.3,.16,.06][j]:0;
 const slam=atk===2||atk===3,reach=atk===0||atk===4,point=atk===1||atk===5;
 const high=slam?b*68:point?b*21:b*9, press=slam?20:10;
 const base=[R(-14+30*s-19*b-12*hurt),R(-55-high+press*s+3*sin(a)+15*dodge+26*death)];
 const root=at(base,-36+13*b,29+high*.35);
 const end=at(root,-46,-root[1]+6);
 stem(end,root,28,25,L,-1);stem(root,base,27,30,hide);
 for(let i=0;i<4;i++){
   const o=along(root,base,i*.125);
   stem(at(o,-18,-18),at(o,14,18),6,6,i===0||i===3?G:K);
   if(i===2)for(let j=-1;j<2;j++)gem(at(o,10*j,12*j),4,j?A:O);
 }
 // Broken manacle and the last three links of its tether.
 for(let i=0;i<3;i++){
   const v=at(root,-15-i*10,-8+i*5);
   stem(v,at(v,-19,5),4,2,K);line(at(v,-3,0),at(v,-14,3),L[3]);
 }
 const shackle=at(root,-8,-3);
 stem(at(shackle,-18,-18),at(shackle,13,16),6,8,A);
 for(let u of [-10,1,11]){
   const rivet=at(shackle,u,u+1);
   gem(rivet,4,K);gem(at(rivet,-1,-1),2,S);
 }
 link(at(root,0,13),at(end,-4,-14),A,6+5*sin(a-.8));
 function finger(i,q,ph){
   const lead=point&&i===0||reach&&i!==3||slam;
   const length=[25,27,23,19][i];
   const aim=lead?96-i*7:78-i*7;
   const curl=sin(a+i*.63),ang=R((120-i*14+curl*5+ph+lag*i*6)*(1-s)+s*aim+b*(slam?32:49));
   const part=(from,t,w,z,shade)=>{const to=add(from,dir(t),z);stem(from,to,w+1,w-1,hide,shade);cut(from,knuckle,hide,t,shade);
    for(let v of [.24,.34]){const m=along(from,to,v);line(add(m,dir(t-90),w*.5),add(m,dir(t+90),w*.6),L[1])}
    // Each phalanx has an offset tendon and an incised hinge.
    const edge=dir(t+90),lit=dir(t-90);
    const start=along(from,to,.42);
    line(add(start,lit,w*.56),add(along(from,to,.81),lit,w*.43),Y[3]);
    line(add(start,edge,w*.7),add(along(from,to,.83),edge,w*.51),K[2]);
    line(add(from,lit,4),add(add(from,lit,5),dir(t),4),W[3]);
    return to};
   const m=part(q,ang,8,length,-i*.26);
   const an2=ang-36-9*i-44*b+(lead?38:0)*s+8*curl+lag*(5+i*4);
   const n=part(m,an2,7,length*.87,-i*.24);
   const angle=an2-28-27*b+(lead?28:2)*s;
   if(i===1||i===3){
     stem(along(q,m,.57),along(q,m,.89),10,10,G);gem(along(q,m,.71),5,K);gem(along(q,m,.71),3,i===1?C:O);
   }
   cut(n,talon,second?G:W,angle);const tip=add(n,dir(angle),21);
   const claw=dir(angle),side=dir(angle-90);
   line(add(n,side,4),add(add(n,claw,14),side,2),second?G[4]:W[5]);
   line(add(n,claw,3),add(n,claw,13),second?A[3]:W[2]);
   if(lead){
     if(f.live&&i===0)trail(m,39,angle+(slam?67:40),angle,8,second?F:HERO.smear);
     hit(m,tip,8)
   }
   return tip;
 }
 const tips=[];
 for(let i=3;i>=0;i--)tips[i]=finger(i,at(base,17-i*2,-23+i*11),0);
 cut(base,palm,hide,90);
 for(let i=0;i<4;i++){
   let q=at(base,11-i*2,-24+11*i);
   stem(at(base,-23,0),q,2,4,L);cut(q,knuckle,hide,104);
 }
 cut(base,[[-21,0],[-7,-22],[13,-14],[21,2],[7,21],[-13,14]],A);
 cut(base,[[-16,0],[-6,-18],[10,-11],[17,1],[6,17],[-12,11]],K);
 // Filigree around the eye opens with the fist, then locks at impact.
 const bezel=[[-16,-2],[-7,-17],[10,-10],[16,1],[6,16],[-11,11],[-16,-2]];
 for(let i=0;i<6;i++){
   const u=at(base,...bezel[i]),v=at(base,...bezel[i+1]);
   line(u,v,i<2?G[4]:A[4]);gem(u,2,A);
 }
 for(let side of [-1,1]){
   const m=at(base,side*10,0);
   cut(m,[[-3,0],[0,-5],[3,-1],[0,5]],A);line(at(m,-1,0),at(m,0,1),W[4]);
 }
 cut(base,diamond,second?F:O);
 const eye=at(base,R(sin(a)*2),0);
 line(at(eye,0,-4),at(eye,0,4),INK);gem(at(eye,-2,-3),1.6,W);
 if(second||b>.6){
   const edge=second?F:O;
   for(let side of [-1,1]){
     let end=at(base,side*4,-1);
     for(const [x,y] of [[7,-6],[10,-5],[13,-12],[21,-17],[19,-22]]){
       const q=at(base,side*x,y);
       line(end,q,edge[b>.6?4:2]);end=q;
     }
   }
 }
 const thumb=at(base,-16,-14),ridge=at(thumb,1-14*b,-25+4*sin(a));
 stem(thumb,ridge,11,9,hide);stem(ridge,at(ridge,18,-9),9,7,L);
 cut(at(ridge,15,-10),talon,W,98+24*b);
 link(at(base,-20,-6),at(base,5,13),G,10+4*cos(a-.7));
 const seal=at(base,-9+R(4*cos(a-.7)+lag*11),22+R(3*cos(a-.7)));
 link(at(base,-5,11),seal,A,2);gem(seal,5,G);gem(seal,3,second?F:O);
 // Breath comes through the giant's teeth. The last volley comes from
 // the eye that lights in the backdrop, on the same side as the fist.
 const t=atk===4?[0,-80]:atk===5?[34,-136]:tips.filter(Boolean).sort((a,b)=>b[0]-a[0])[0];
 return finish([base[0]-34,base[1]-30,72,57],t);
}
// A carved marionette dances below four taut wires. After the last string
// breaks his controller steps down on his own fingers, wearing the set for a cloak.
function maestro(k,f){
 const d=studio(k,f),{cut,stem,dot,ink,gem,cloth,sword,trail,hit,finish,link,line}=d;
 const {second:q,fire:s,load:b,walk,dodge,hurt,death,a,j,atk}=f;
 const fall=atk===1,slash=atk===4,call=atk===2||atk===5;
 const dance=walk?f.stride*2:0;
 const drag=atk>=0?[0,0,-.1,-.18,-.2,-.1,.14,.64,.8,.6,.4,.22,.1,0][j]:0;
 const height=R(54+f.bob*2-9*b-10*hurt+31*dodge+(fall?36*b-28*s:0)-31*death);
 const hip=[R(-6*b+11*s-8*hurt),-height];
 const tilt=12+19*s-21*b-28*hurt+19*death;
 const neck=add(hip,dir(180-tilt),q?42:31);
 const face=at(neck,q?11:5,q?0:-11+R(sin(a-1)));
 const tether=(q0,x)=>{if(!q&&death<.2)line(q0,[x,-191],A[3])};
 if(!q&&death<.2){
   // Carved yoke. Brass eyelets sit directly on the four wire tips.
   cut([0,-191],[[-73,-10],[-61,-7],[-9,-9],[0,-16],[11,-10],[58,-8],[68,-12],[62,-2],[16,-2],[0,4],[-18,-2],[-69,-2]],wood);
   line([-67,-195],[60,-195],G[3]);
   for(const u of [-65,-37,37,58]){
     gem([u,-192],4,G);gem([u,-192],2,K);
     line([u,-193],[u,-191],A[3]);
   }
   for(let sign of [-1,1]){
     const x=sign*13;
     link([x*3,-197],[x,-211],A,2);
     stem([x,-211],[0,-199],3,4,K);
   }
   gem([0,-198],9,G);cut([0,-199],diamond,C);
   line([-2,-203],[-3,-200],W[4]);
 }
 const puppetJoint=(p,r)=>{gem(p,r+1,K);gem(p,r,G);gem(p,r*.5,H)};
 for(let i of [-1,1]){
   const root=at(hip,i*5,1);
   const phase=walk?(j+(i>0?0:4))%8:0;
   const [push,lift]=lungeFoot(f,i);
   const foot=[walk?dance-f.stride*(phase<=4?phase:8-phase):i*11+push,-5-lift-R((phase>4?sin((phase-4)*Math.PI/4)*8:0)+24*dodge+(fall?b*28:0))];
   const leg=ikp(root,foot,28,27,-1),knee=leg.mid;
   stem(root,knee,8,4,i>0?C:K);stem(knee,foot,5,3,wood);
   stem(along(knee,foot,.32),foot,5,3,K);
   const stocking=angOf(knee,foot);
   for(let t of [.38,.62,.84]){
     const u=along(knee,foot,t);
     line(add(u,dir(stocking-90),3),add(u,dir(stocking+90),3),i>0?A[4]:K[4]);
   }
   cut(foot,[[-4,-5],[4,-3],[8,0],[15,-2],[10,4],[-4,4]],C);
   line(at(foot,-3,3),at(foot,9,3),G[3]);puppetJoint(knee,4);
   tether(knee,i*37);
 }
 const tug=R(4*sin(a-.9)-6*s-9*drag);
 cloth(at(neck,-12,0),at(neck,8,0),at(hip,-34+tug,q?30:19),at(hip,5,16),q?V:C,5,4);
 // Split train. The two hems change direction after the dancer does.
 for(let i=0;i<2;i++){
   const root=at(hip,-5-i*5,2),v=at(hip,-15+tug-7*i,13+i*2);
   const edge=at(v,-8-5*i+R(4*sin(a-i)),11+R(4*cos(a-i)-10*drag));
   stem(root,v,4,3,i?C:V);stem(v,edge,3,1,i?V:C);line(v,edge,A[4]);gem(edge,2,G);
 }
 const shoulder=at(neck,-12,3);
 function arm(far){
   const base=far?at(neck,10,3):shoulder,sign=far?1:-1;
   const fling=far?call?.92*s:.2*s:s,dx=far?18:13;
   const target=at(base,dx+fling*(q?60:24)-b*(far?-8:29),16+sign*4+sin(a+sign)*5-36*b+fling*(q?19:8)-(call?52*s:0));
   const {mid,end}=ikp(base,target,q?39:18,q?41:19,far?-1:1);
   stem(base,mid,q?8:6,4,q?K:C);stem(mid,end,5,3,q?L:wood);
   puppetJoint(mid,4);tether(end,far?58:-65);
   stem(along(mid,end,.6),end,6,4,G);
   const elbow=angOf(mid,end);
   for(let t of [.29,.5]){
     const u=along(mid,end,t);
     line(add(u,dir(elbow-90),3),add(u,dir(elbow+90),3),q?O[3]:W[4]);
   }
   if(q){
     const hand=at(end,5,3);stem(end,hand,8,7,L);
     for(let i=-1;i<4;i++){
       let p=at(hand,5,4*i-3),t=51-10*i+15*b+22*s+sin(a+i)*5;
       const m=add(p,dir(t),i<0?10:17),n=add(m,dir(t-32-17*b),i<0?6:13);
       stem(p,m,3,2,L);stem(m,n,2.3,1,B);
       gem(m,2,K);dot(at(m,-1,-1),A[5]);line(at(n,-1,0),at(n,1,1),W[4]);
       if(!far&&i===1){hit(hand,n,6);trail(m,18,t+40,t-26,4)}
     }
     if(!far&&slash){
       const z=add(end,dir(22+130*b+38*s+12*drag),43);
       link(end,z,G,2);cut(z,[[-10,4],[-11,-6],[-7,-12],[9,-9],[12,1],[6,12],[-6,9]],wood);
       crown(at(z,0,-8));line(at(z,-6,-3),at(z,4,0),INK);dot(at(z,2,-1),O[4]);
       line(at(z,-3,4),at(z,5,3),INK);hit(end,z,11);
     }
   }else{
     gem(end,4,W);
     if(!far){
       const angle=122+53*b-42*s+4*sin(a)+(fall?24*s:-5*s);
       const tip=sword(end,angle,59,3.3);
       trail(end,58,angle+35,angle,6);hit(end,tip,4);
     }
   }
   if(far&&call)hit(end,at(end,6,0),5);
 }
 function crown(p){
   cut(p,[[-13,1],[-16,-17],[-7,-9],[-3,-24],[3,-10],[11,-19],[9,1]],G);
   stem(at(p,-13,0),at(p,10,-1),3,3,A);gem(at(p,1,-3),3,lit);
   for(const [x,y] of [[-15,-17],[-3,-23],[10,-19]])gem(at(p,x,y),2,G);
   for(let x of [-8,6])dot(at(p,x,-2),W[4]);
 }
 arm(true);
 stem(hip,neck,9,14,q?K:C);stem(at(hip,-9,0),at(hip,10,0),4,4,G);
 for(let i=1;i<5;i++){
   const u=along(hip,neck,i/5);
   line(at(u,-6,1),at(u,8,-3),G[2]);line(at(u,0,0),at(u,6,-2),G[4]);
   gem(at(u,4,-2),2,G);dot(at(u,3,-3),W[5]);
 }
 if(q){
   cut(face,[[-33,17],[-27,-10],[-17,-25],[1,-32],[20,-22],[27,-3],[18,15],[12,34],[-7,21]],V,90,-1);
   for(let sign of [-1,1]){
     const bell=at(face,sign*36+4*sin(a),-8+7*cos(a+sign));
     stem(at(face,sign*9,-19),bell,10,1,C);gem(bell,4,G);
     const tip=at(bell,R(3*sin(a+sign)-6*drag),6);
     stem(bell,tip,2,1,A);gem(tip,2,G);
     line(at(face,sign*15,-16),at(bell,0,-2),V[3]);
   }
 }
 const ruff=at(neck,0,4);
 for(let i=-3;i<=3;i++){const c=at(ruff,i*5,7-abs(i)*3);cut(c,[[-5,-6],[3,-9],[5,1],[0,7],[-4,2]],i%2?W:Y,90+i*7)}
 if(!q)crown(at(face,0,-8));
 cut(face,q?[[-15,-12],[-4,-20],[13,-17],[19,-9],[15,1],[17,9],[10,20],[1,21],[-10,9],[-15,6]]:[[-9,-9],[6,-10],[9,-4],[8,0],[13,4],[8,5],[7,11],[-4,9],[-9,0]],q?W:wood);
 if(q){
   for(const i of [-1,1]){
     const eye=at(face,3+i*7,-5);
     cut(eye,[[-5,-3],[0,-2],[5,-5],[4,1],[-3,5]],K);
     dot(eye,F[4]);dot(at(eye,1,0),F[3]);line(at(eye,0,3),at(eye,i,8),C[2]);
   }
   cut(at(face,4,0),[[-2,-5],[1,-7],[5,3],[-1,5]],Y);
   line(at(face,-11,-13),at(face,-5,-17),W[5]);
   for(const [x,y,X,Y] of [[-11,3,-8,5],[-8,5,-9,9],[11,-16,10,-12],[10,-12,15,-9]])line(at(face,x,y),at(face,X,Y),W[1]);
   ink(face,[[-6,5],[5,10],[15,4],[9,15],[4,17],[-1,14]],INK);
   for(let i=-1;i<=2;i++)line(at(face,3+i*3,10),at(face,3+i*3,12),G[3]);
 }else{
   line(at(face,2,-4),at(face,8,-3),INK);dot(at(face,6,-2),O[4]);line(at(face,0,4),at(face,8,6),INK);
   stem(at(face,-6,2),at(face,-3,14),5,1,W);gem(at(face,-8,0),3,G);
   for(let i=0;i<3;i++)line(at(face,-8+2*i,4),at(face,-6+2*i,8+i),W[2]);
   line(at(face,3,0),at(face,6,1),H[1]);dot(at(face,5,-3),W[4]);
 }
 arm(false);cut(shoulder,[[-13,-3],[-7,-9],[3,-7],[10,0],[8,9],[-3,10],[-13,5]],q?C:G);gem(shoulder,5,K);gem(shoulder,3,O);
 return finish([hip[0]-15,Math.min(face[1]-10,hip[1]-18),35,-face[1]-1]);
}
export const draw=(k,f)=>k.n===39?giant(k,f):maestro(k,f);

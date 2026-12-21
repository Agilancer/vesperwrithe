// The outcasts. Local measurements in Straker's units: 30.5 leg, 16
// shoulders to hip, 16 arm, 11×13 face. Moving parts keep their own pivots.
import {studio,at,along,add,dir,ikp,angOf,INK,HERO,M,ENV,ZOMBIE,
        S,K,G,A,W,B,V,T,O,F,C,H,L,J,P,Y,R,sin,cos,PI} from './kit.mjs';
import {ribbon,cyl} from '../../rig.mjs';
const D=M.brass, E=M.ember, Z=M.star, U=M.birch, I=ENV.ice,
 Q=[...M.moss,J[4],G[4]],X=M.rose;
const skull=[
 '..bbwwbb..','.bwwwwwbb.','bwwwbbwwba','bwwbbbbbaa','bwbkkabkka',
 '.bkkckbkc.','.abbbaakba','..abbbbk..','....abbwb.','....b.k.b.'
];
// Portraits layered with independently pivoted hoods, instruments, parasitic mouths.
const masks={
 23:['...222233...','..233443322.','.1333222332.','.23231kb212.',
     '.12111k2222.','1a2112000k1.','.1131k0cfk2.','..1221212132',
     '..k121232122','...k1210002.','...k1102221.','....0k00001.','....0k111k..'],
 25:['....334433..','..233343332.','.23323322332','122233222221',
     '1222332aabb.','12222kkkkkk.','11212ckcccc.','1112acckkaba',
     '12221abbbwb.','121212aba1a.','2121121abb..','1222121.ak..'],
 26:['..2334443322...','.233443333332..','12343212223322.',
     '123311122aabba.','2322k2kaaaaaaa.','12212211a0kck2.','221221abba00aa2',
     '21112222baaa3b.','11212222ba2201.','121221022aaa1..','2111221012ba...'],
 27:['...wbbbbba...','..bwbbabbba..','.bwbbbaabba..','abbbbbbbabbb.',
     'abbaaabbbabb.','baaabaabbaa..','aabbbaakkckb.','aaabbabaaaabb',
     '.aabbbaaabbb.','aabbaaaaakkb.','aaa..aaabab..','aa....aaaaa..'],
 28:['.222333222..','12333332222.','123322111122','122a00aabbb.',
     '12abk0akfaa.','.2bbbaa00aab','.1ababaa012.','..aab31110..','...ab1210...'],
 29:['....wb........','..bwbbbbaa....','.wb0011kba....','bba02ck0abbb..','baacccf1aaabb.',
     'abaccfk0110aa.','..ba001b211ab.','...aba0a22aab.','....bba0aab...','.....abbaa....'],
 31:['...bbwbbba...','..abwbbbwwba.','.aabaabbbbbb.','abbbbaaaabba.','abbaaabkkddk.',
     'kdddkddkccfck','akcckbakckfck','kabakbbwkcokk','.kaabwwbkkbbp','..kaabwppbwba',
     '...kaabkkkkaa','....kkabwbbw.','.....kabbbbk.','......kkkkk..'],
 33:['..111222222...','.12233333321..','1232232223221.','12212222aaaba.',
     '1211211abbbwb.','.1111babkkkkb.','1k1ababaakccb.','k11aakaabbaaba',
     '11.0aaabbbabb.','.1.0kabbaa00..','...0kaaaaabb..','...0ka..aaa...'],
 35:skull,
};
const styles={
 // leg, torso, upper arm, forearm, mass, resting hunch, shift, coat, trim, trousers, boot, skin, hair, eyes
 23:[31,19,10,10,1.32,15,-3,E,D,K,H,P,H,F],
 25:[34,17,9,9,.88,-3,0,C,X,M.tails,K,L,C,O],
 26:[0,24,17,17,1.26,8,3,U,T,U,A,U,T,O],
 27:[31,17,10,9,1,22,0,H,S,H,H,ZOMBIE.fleshB,H,C],
 28:[32,18,10,9,.97,7,0,Z,D,K,H,ZOMBIE.fleshB,M.tails,C],
 29:[27,20,10,10,.88,9,0,M.vest,D,V,M.witch,W,M.vest,F],
 30:[40,24,13,13,1.54,9,0,K,S,S,K,S,K,F],
 31:[28,18,10,11,1.04,29,1,M.ash,Q,K,H,J,M.ash,F],
 33:[32,16,9,8,.95,-9,0,M.tails,M.rose,M.tails,K,L,HERO.hair,O],
 35:[26,15,8,8,.84,6,0,V,G,V,H,B,K,F],
 36:[34,18,10,11,.82,18,-4,Z,D,M.witch,A,L,K,O]
};
const hot=[...E.slice(0,4),...F.slice(1,5)];
function flow(f,offset=0){
 const i=(f.j+offset+8)%8;
 return [(i<=4?2-i:i-6)*f.stride,i<5?0:i===6?7:4];
}
function paintMask(g,o,mask,pal,flip=false){
 const [x,y]=o.map(R);
 mask.forEach((row,j)=>{for(let i=0;i<row.length;i++){const color=pal[row[i]];if(color)g.dot([x+(flip?-i:i),y+j],color)}});
}
const cond=(s,val)=>s?val:0;
export function draw(k,f){
 const n=k.n,g=studio(k,f);
 const {j,a,walk,fire:r,load:u,death:z,hurt:v,dodge:ev,name:m,live}=f;
 const {line,dot,cut,gem,link,hit,stem,finish,cloth,trail,sword,l,pt}=g;
 const [leg,spine,bicep,fore,mass,stoop,shift,coat,trim,trouser,boot,flesh,hair,eye]=styles[n];
 const back=n===33?-1:1,hotIron=n===30&&!f.second&&m!=='temper',cool=n===30&&!hotIron;
 const faceColors={a:flesh[1],b:flesh[flesh.length-2],w:flesh.at(-1),k:INK,c:eye.at(-2),f:eye.at(-1),d:D[3],o:F[2],p:B[3],
  0:hair[0],1:hair[1],2:hair[2],3:hair[3],4:hair[4]};
 const wave=sin(a-.9),sway=R(2*wave),action=u+r,death=z*z;
 // Inertia of flexible materials. The tips catch up two keys after the
 // strike, pass the resting pose, then settle independently of the wrist.
 const swing=f.atk>=0?[0,-.12,-.36,-.56,-.7,-.42,.28,.82,1,.76,.18,-.23,-.1,0][j]:ev*.7-v*.9;
 const lash=f.atk>=0?[0,0,-.12,-.36,-.56,-.7,-.42,.28,.82,1,.76,.18,-.23,0][j]:ev*.9-v*.65;
 const toss=R(7*swing+2*sin(a-1.6)),curl=R(6*lash+2*sin(a-2.1));
 const hop=Math.sin(PI*ev/2)*9,move=walk?sin(a-PI/2):0;
 const spring=cond(['breach','trapeze','scramble','jet','recoil'].includes(m),[0,0,0,0,0,.3,.84,1,.72,.4,.12,0,0,0][j]);
 // At Bowl release the projectile assumes ownership of the iron sphere.
 const bowl=n===35&&m==='bowl'&&!f.second;
 const mounted=n===35&&!f.second&&(!bowl||j<6);
 const dismount=bowl&&j>=6?[20,18,13,6,0,0,0,0][j-6]:0;
 const float=cond(n===29,17+R(3*f.bob)+6*u+12*ev)+cond(n===31,8+R(3*wave)+u*11+8*ev)+cond(mounted,20)+dismount;
 const jump=R(hop+spring*(m==='trapeze'?31:m==='scramble'?6:m==='breach'?25:14));
 const sole=-float-jump,rest=cond(n===27,f.second?8:3)+cond(n===31,3);
 const low=(m==='scramble'?13:m==='butt'?7:m==='smash'?12:m==='fence'?10:m==='bowl'?7:m==='fold'?6:4);
 const base=leg?leg+1:32;
 const step=n===30?11:n===35?5:n===27?4:7;
 const twist=R(fireDrag(m,r,u)),sit=R(Math.min(14,5*v+u*(n===27?9:4)+low*r+z*13));
 const hip=[shift+R(3*(r-u)-v*4+twist*.18),sole-base+(leg?sit+rest+R(walk?1.4*f.bob:0):0)];
 const axis=Math.max(n===27?91:54,180-stoop-(n===27&&f.second?30:0)+v*20+twist+ev*9-death*36);
 const neck=add(hip,dir(axis),spine),top=at(neck,back, -2+R(f.bob*.7));
 const center=along(hip,top,.68);
 const headbase=at(top,2+R(3*r+cond(n===27,3)+cond(n===31,2)),R(2*u-v-(n===30?5:3)));
 const width=R(mass*8),bodyColor=n===30?(cool?I:K):coat;
 const hold=cond(m==='butt'||m==='latch',r);
 const face=at(headbase,R(hold*2)+(n===31?3:0),R(-hold)-(n===31?2:0));
 // Limit the wrist arc at floor contact without shrinking weapons.
 const minAngle=(hand,len,pad)=>Math.acos(Math.max(-1,Math.min(1,(-hand[1]-pad)/len)))*180/PI;
 const ribbonPath=(nodes,widths,ramp)=>ribbon(l,nodes.map(pt),widths,cyl(ramp));
 function flare(o,ray=10,ramp=F){
   const w=ray*.34;
   cut(o,[[-3,1],[-w,-2],[-2,-ray*.55],[-1,-4],[2,-ray],[w,-3],[w+1,-5],[w,0],[0,3]],ramp,90+sway*6,0,null);
   line(o,at(o,0,-ray/3),ramp.at(-1));
 }
 function path(nodes,col){for(let i=1;i<nodes.length;i++)line(nodes[i-1],nodes[i],col)}
 function detail(origin,nodes,col){path(nodes.map(p=>at(origin,...p)),col)}
 function accent(p,light,body){
   line(at(p,0,-2),at(p,0,2),body);line(at(p,-1,0),at(p,1,0),body);dot(p,light);
 }
 function thread(start,end,col,fall=0){
   let q=start;
   for(let i=1;i<=10;i++){const t=i/10,p=at(along(start,end,t),0,sin(PI*t)*fall);
     line(q,p,col);q=p;}
 }
 function tube(p,b,len,width,metal,lit,sleeve=K){
   const end=add(p,dir(b),len),perp=dir(b+90);
   stem(p,end,width+1,width*.85,sleeve);
   for(const t of [.1,.3,.75,.96]){
     const mid=along(p,end,t);
     stem(add(mid,perp,width),add(mid,perp,-width),1.55,1.65,metal);
   }
   cut(end,[[-1,-width],[2,-width+1],[2,width-1],[-1,width]],lit, b);
   return end;
 }
 // Rear silhouettes are drawn before the trunk to keep its centre readable.

 function moth(foreground){
   const folded=m==='fold'?r:0;
   for(const side of [1,-1]){
     const near=side<0, fold=near&&folded>.4;
     if(foreground!==fold)continue;
     const shoulder=at(top,-4,5),pivot=at(shoulder,0,3);
     function panel(hind){
       const angle=hind? -45-12*wave-9*u-39*r+folded*47+2*curl : -123+16*wave-22*u+35*r+(near?-2:-30);
       const direction=fold?1:side;
       const wingAng=direction<0?angle:-angle;
       const fan=side===1?.66:1;
       const q=(x,y)=>add(add(pivot,dir(wingAng),x*fan),dir(wingAng-90*direction),y*fan*(1-.13*wave));
       const shape=(pts,c,d=0)=>cut([0,0],pts.map(p=>q(...p)),c,90,d-(near?0:.9));
       if(hind){
         shape([[0,0],[9,-7],[22,-12],[31,-8],[37,-9],[30,0],[33,3],[27,8],[26,13],[20,14],[10,9]],M.witch);
         shape([[4,0],[16,-6],[28,-3],[24,4],[20,8],[10,6]],X);
         shape([[22,2],[33,4],[46+curl*.45,16+curl],[32,10],[24,7]],M.vest);
         path([q(28,6),q(33,7),q(44+curl*.45,15+curl)],V[3]);
         shape([[11,1],[18,-4],[22,1],[18,5]],D);gem(q(18,1),2,O);
       }else{
         shape([[0,0],[12,-8],[36,-15],[55,-12],[48,-5],[48,0],[42,2],[40,8],[35,8],[31,13],[23,10],[16,12]],M.witch);
         shape([[2,0],[35,-13],[52,-12],[38,-7],[20,-7]],D);
         for(let i=0;i<5;i++){
           const x=15+i*6;
           shape([[x-5,-4],[x+3,-7],[x,1],[x-4,6]],i===2?O:V);
           line(q(x-5,-4),q(x-3,4),G[3]);
         }
         shape([[11,0],[22,-5],[33,0],[25,7],[20,7]],X);
         shape([[15,0],[22,-3],[29,0],[23,4]],G);
         gem(q(22,0),3,K);dot(q(21,0),W.at(-1));
         if(near){
           line(q(22,-1),q(22,2),u>.55?G[4]:O[3]);
           for(const [x,y] of [[37,5],[29,9],[17,8]]){
             shape([[x-3,y],[x,y-2],[x+2,y],[x,y+1]],X);
             dot(q(x,y),Y[3]);
           }
           path([q(14,-8),q(36,-14),q(45,-13)],D[5]);
         }
         line(q(0,0),q(15,0),D[5]);
       }
     }
     panel(true);panel(false);
   }
 }
 if(n===29)moth(false);
 if(n===25){
   // Mechanical shuttle arms threaded across opposing pivots.
   const root=at(center,-6,0), needles=[];
   for(let i=0;i<4;i++){
     const upper=i<2?-1:1, dx=i%2===0?-1:1;
     const reach=(m==='mend'?upper<0:m==='stitch'?i%2===1:false)?r:0;
     const elbow=at(root,dx*(14+3*u+R(2*cos(a+i)))-8+reach*12,upper*(i%2===0?11:18)+sway);
     const end=at(elbow,dx*(9-4*u)+5+reach*21,upper*(12+R(4*sin(a+i))+7*u-8*reach));
     const point=add(end,dir((dx<0?-85+27*upper:90-upper*19)+toss*upper*3),14);
     stem(root,elbow,2,1,A);stem(elbow,end,1.4,1.5,S);
     gem(elbow,3,D);gem(elbow,1,C);gem(end,2.2,D);
     line(end,point,W.at(-1));line(at(end,0,1),along(end,point,.66),S[4]);
     dot(end,C[5]);needles.push(end);
     if(i>0)thread(needles[i-1],end,C[5],3+sway);
     if(i===1||i===3)thread(end,root,X[4],14+sway+upper*curl);
   }
   cut(root,[[-6,9],[-8,4],[-9,-8],[-4,-11],[2,-6],[2,7]],K);
   for(let b=-5;b<=5;b+=2)line(at(root,-8,b),at(root,-1,b),C[4]);
   const knot=at(root,-7,5),loose=at(knot,-16-curl,15-toss);
   thread(knot,loose,X[4],5-3*wave);
   thread(at(knot,1,0),loose,C[3],11+curl);
 }
 if(n===31){
   // Internal faces sit under one moving meniscus, bright windows ride the glass.
   const b=at(hip,-10+R(2*wave),-22+sway-R(5*u)+4*r);
   const sw=1+.2*u-.06*r+.04*wave;
   const bladder=(pts,c,d=0)=>cut(b,pts.map(([x,y])=>[x*sw,y*sw]),c,90,d);
   bladder([[-16,10],[-21,0],[-20,-10],[-15,-19],[-7,-23],[3,-22],[12,-15],[16,-6],[14,4],[7,12],[-5,16]],T);
   bladder([[-18,-8],[-10,-9+sway],[0,-10],[11,-8-sway],[13,1],[7,10],[0,13],[-13,10],[-18,4]],Q);
   for(const [x,y] of [[-11,0],[-2,5],[1,-8]]){
     const q=at(b,x*sw+R(1.5*cos(a+y)),y*sw+R(2*sin(a+x)-swing*2));
     cut(q,[[-4,-2],[-3,-5],[0,-6],[4,-3],[3,2],[0,4],[-4,3]],J,90,.2,null);
     line(at(q,-3,-2),at(q,-2,-1),M.moss[0]);dot(at(q,1,-2),M.moss[1]);
     line(q,at(q,0,2),M.moss[0]);
   }
   // The soul presses against the glass a beat after the bladder inflates.
   const palm=at(b,-10*sw-2*lash,-6*sw+curl*.37);
   cut(palm,[[-2,-2],[2,-2],[3,0],[0,4],[-2,2]],M.hex,90,0,null);
   for(let d=-2;d<3;d+=2)line(at(palm,d,-1),at(palm,d*1.5,-6+Math.abs(d)-2*u),J[4]);
   line(palm,at(palm,4,-2),J[4]);
   for(let i=0;i<3;i++){
     const t=(a/(2*PI)+i/3)%1;
     const p=at(b,(-5+2*sin(2*PI*t))*sw,(-10-t*10)*sw);
     gem(p,t<.67?1.55:.8,T);dot(p,I[3]);
   }
   for(let i=0;i<3;i++){
     const q=at(b,-13+i*7,-11-R(1.5*sin(a+i*2)));
     gem(q,1.5,T);dot(q,O.at(-1));
   }
   path([[-18,-6],[-16,-13],[-13,-16],[-10,-17]].map(p=>at(b,p[0]*sw,p[1]*sw)),I.at(-1));
   line(at(b,-8*sw,-18*sw),at(b,-5*sw,-19*sw),W.at(-1));
   for(let i=-1;i<2;i++)stem(at(b,i*12,12-i*i*4),at(hip,i*4,-3),2,3,H);
   // Thin spurts escaping below the bladder give the float its thrust.
   const nozzle=at(b,-9,13);
   stem(at(nozzle,0,-3),nozzle,2.5,2,D);
   if(z<.3)for(let i=0;i<3;i++){
     const t=((j/(f.atk<0?8:14))+i/3)%1;
     const p=at(nozzle,-2-4*t+2*sin(PI*t),(-nozzle[1]-3)*t);
     if(t<.89){
       line(at(p,0,-2),p,Q[4]);line(p,at(p,-1,1),Q[3]);dot(p,Q.at(-1));
     }else line(at(p,-2,1),at(p,2,1),Q[3]);
   }
 }
 if(n===23){
   const pack=at(center,-14,-1);
   cut(pack,[[-6,-8],[-3,-13],[4,-13],[7,-6],[6,11],[-3,12],[-7,6]],H);
   for(const i of [-8,-4,2,7])line(at(pack,-6,i),at(pack,3,i+1),D[4]);
   for(let i=0;i<3;i++)gem(at(pack,-4,-6+i*5),3,K);
   flare(at(pack,-4,-14),6+R(2*wave)+R(8*v));
   for(let i=0;i<2;i++){
     const t=(2*a/(2*PI)+i/2)%1;
     const q=at(pack,-5-6*t-toss*.65,-19-11*t);
     line(q,at(q,1,1),t>.56?F[1]:F[3]);
   }
 }
 if([28,30,33,36].includes(n)){
   const sh=at(top,-9*back,2), hem=at(hip,-back*(n===30?29:18)-R(5*move+8*action)-curl,19+sway-5*v-toss);
   cloth(sh,at(top,3,3),hem,at(hem,back*(n===30?31:14),3-sway),n===30?C:n===33?M.wine:coat,5,n===30?7:3);
   line(sh,hem,trim[2]);
   if(n===28){
     const edge=at(hem,11,1-sway);
     line(at(hem,1,-2),edge,D[4]);line(at(hem,2,-5),at(edge,0,-3),Z[5]);
     accent(at(hem,7,-6),Y[3],D[4]);
   }
   if(n===33){
     const tip=at(hem,6,6+sway);
     ribbonPath([sh,along(sh,hem,.68),tip],[4,4,1],M.wine);
     line(at(hem,-1,-3),tip,X[4]);
   }
   if(n===36){
     const crest=at(hem,5,-6);
     accent(crest,W[5],O[3]);line(at(hem,1,-1),at(hem,8,0),D[4]);
   }
 }
 if(mounted){
   const q=[0,-10], rot=(walk?f.j/8*PI*2:0)+.44*r;
   gem(q,10,K);
   for(let i=0;i<4;i++){
     const theta=rot+i*PI/2;
     const atRing=(d,l)=>at(q,l*cos(d),l*sin(d));
     path([atRing(theta,9),atRing(theta+.38,8),atRing(theta+.9,5),q],S[4]);
     gem(atRing(theta,7),1.6,G);
   }
   gem(q,3,D);gem(q,1,V);
 }
 if(n===26){
   const keel=at(hip,-3,0);
   const bow=a=>at(keel,...a);
   cut(keel,[[16,-9],[10,14],[4,24],[11,31],[-16,32],[-43,29],[-34,26],[-51,23],[-30,21],[-42,13],[-24,15],[-25,9],[-9,3]],U);
   for(let i=0;i<4;i++){
     const t=bow([-38+i*5,26-i*3]);
     path([t,bow([-7,27-i*4]),bow([2+i,16-i*5])],U[1]);
     line(at(t,1,-1),at(t,8,-1),U[4]);
   }
   // Trailing, torn strips of seaweed stream from the wreck's rail.
   for(let i=0;i<2;i++){
     const pin=bow([-10+i*6,9-i*2]),tip=at(pin,-27-i*7-curl,-8+i*10+R(4*sin(a+3*i))-toss);
     const bend=at(along(pin,tip,.56),0,-3+R(3*cos(a+3*i)));
     ribbonPath([pin,bend,at(tip,6,2),tip],[4,4,2,1],i?M.teal:T);
     line(at(pin,-1,0),bend,T[4]);
   }
   cut(keel,[[12,-8],[20,-11],[12,17],[1,30],[-16,29],[0,24],[8,10]],D);
   link(bow([-33,19]),bow([8,9]),A,9+sway);
   for(let i=0;i<5;i++)gem(bow([-19+i*5,17+R(4*sin(i))]),(i%3)+1.5,i%2?T:S);
 }
 function legPair(far){
   const stepPhase=far?4:0,side=far?1:-1;
   let [fx,fy]=walk?flow(f,stepPhase):[side*(step+R(4*u+4*r)),0];
   // The leading boot leaves the floor before the thrust. Plant at
   // the final world coordinate, then draw the trailing leg up to it.
   if(m==='fence'||m==='lunge'||m==='cannon'){
     const distance=m==='fence'?22:m==='lunge'?30:-16;
     const sign=Math.sign(distance),lead=side*back===sign;
     const fixed=R(distance*Math.min(1,Math.max(0,(j-4)/4)));
     const transfer=lead?[0,0,0,0,.09,.36,.8,1,1,1,1,1,1,1]:[0,0,0,0,0,0,.12,.4,.68,.93,1,1,1,1];
     fx=side*step+back*(R(distance*transfer[j])-fixed);
     fy=lead?[0,0,0,0,3,6,4,0,0,0,0,0,0,0][j]:[0,0,0,0,0,0,3,7,6,3,0,0,0,0][j];
   }
   if(n===29||n===31){fx+=R(5*cos(a+side));fy=4+R(3*sin(a+side));}
   if(mounted){
     fx=side*(4+R(1.5*u))+R(wave);
     // The boot overlaps the stepped upper edge of the sphere by one row.
     fy=-(1+R(10-Math.sqrt(100-fx*fx)));
   }
   const root=at(hip,2*side,0),ankle=[fx*back,sole-3-fy+R(3*z)];
   const knee=ikp(root,ankle,leg*.51,leg*.49,-back).mid;
   const shade=far?-1:0;
   const b=n===30&&cool?I:boot;
   stem(root,knee,3.9*mass,2.8*mass,n===35&&far?X:trouser,shade);
   stem(knee,ankle,3.2*mass,2*mass,n===35&&!far?M.motley:b,shade);
   gem(knee,2.8*mass,n===30?S:n===31?G:trouser,shade);
   if(n!==29&&n!==27){
     const t=along(knee,ankle,.24);
     line(at(t,-R(2*mass),0),at(t,R(3*mass),1),trim[3]);
   }
   cut(ankle,[[-2,-2],[2,-1],[5,1],[8,1],[7,2],[-3,2]].map(([x,y])=>[x*back*mass,y]),b,90,shade);
   const shin=t=>along(knee,ankle,t);
   if(n===35){
     const p=shin(.57);
     accent(p,D[6],far?V[3]:X[4]);
     line(at(ankle,-1,-1),at(ankle,3,0),D[4]);dot(at(ankle,5,0),G[3]);
   }
   if(n===27){
     // The calf wraps ride the shin. A broken link swings on the open cuff.
     for(const t of [.29,.49,.69]){
       const p=shin(t);line(at(p,-2,1),at(p,2,-1),A[far?3:5]);
     }
     stem(at(ankle,-3,-2),at(ankle,3,-2),1.8,1.6,K,shade);
     if(!far){
       const q=at(ankle,-3,-2);
       gem(q,1.6,S);
       const p=at(q,-5-sway,1-Math.min(1,fy)-Math.max(0,toss));
       line(q,p,S[4]);gem(p,1.5,S);
     }
   }
   if(!far&&n===28){
     const p=shin(.27);
     cut(p,[[-4,-3],[4,-1],[3,3],[-2,1],[-3,4]],H);
     line(at(p,-4,-3),at(p,3,-1),D[5]);
     line(at(ankle,0,-1),at(ankle,3,0),A[4]);
   }
   if(n===23||n===33||n===36){
     const p=shin(.56);
     line(at(p,-2,0),at(p,2,1),n===33?K[4]:H[2]);
     dot(at(p,1,1),n===33?S[5]:D[5]);
     line(at(ankle,-1,-1),at(ankle,2*back,0),n===33?K[5]:A[4]);
   }
   if(n===30){
     line(at(knee,-3,0),at(ankle,-1,-3),cool?O[3]:F[2]);
     cut(knee,[[-4,-3],[4,-6],[8,-7],[6,3],[0,5],[-4,2]],cool?I:S,90,shade);
     detail(knee,[[-3,-2],[3,-4],[0,1],[-2,2]],cool?O[2]:K[2]);
     line(at(knee,-3,-3),at(knee,1,-5),W[4]);
     for(const t of [.54,.72])line(at(shin(t),-3,0),at(shin(t),3,-1),cool?O[3]:S[4]);
     detail(ankle,[[1,-1],[5,0],[10,1]],cool?I[3]:S[5]);
   }
 }
 if(n!==26)legPair(true);
 if([25,29,36,30].includes(n)){
   const left=n===25?-27:n===29?-18:-14;
   const clothBase=at(hip,left-sway-R(7*r),n===25?30:n===29?21:24);
   const close=at(hip,n===25?13:7,22+4*wave);
   cloth(at(hip,-6,-2),at(hip,5,-2),clothBase,close,coat,n===25?8:4,n===25?1:3);
   line(at(clothBase,1,-2),at(close,-1,-2),trim[3]);
 }
 if(n!==26)legPair(false);

 // Tuned palm targets: a rest, a loaded grip and a point of maximum extension.
 const hands={
   cannon:[[12,8],[0,10],[8,5]],grape:[[12,8],[5,1],[16,4]],recoil:[[10,9],[-8,-7],[20,-2]],
   needle:[[6,13],[-6,-11],[21,2]],stitch:[[6,12],[-10,9],[20,-6]],mend:[[7,10],[2,17],[6,-17]],
   anchor:[[16,19],[-9,-29],[31,12]],splinters:[[16,19],[-1,14],[30,4]],breach:[[16,19],[-14,19],[29,11]],
   butt:[[12,6],[4,6],[8,-6]], shackle:[[12,7],[-6,-9],[19,4]], scramble:[[8,6],[-2,15],[19,15]],
   fence:[[14,9],[-3,5],[20,-1]],latch:[[13,8],[-11,6],[15,6]],whip:[[14,8],[-7,-12],[17,-6]],
   dust:[[12,9],[6,-17],[21,3]],fold:[[12,9],[-14,11],[7,0]],proboscis:[[12,9],[0,15],[-11,6]],
   slag:[[16,15],[-3,-14],[28,6]],temper:[[16,15],[14,8],[6,-22]],smash:[[16,15],[-7,-23],[23,15]],
   drip:[[9,14],[5,19],[18,15]],spray:[[9,14],[-9,3],[23,3]],jet:[[9,14],[6,11],[20,-5]],
   reflection:[[6,13],[4,7],[18,-1]],swap:[[6,13],[-10,-8],[6,-16]],lunge:[[6,13],[-11,8],[20,5]],
   juggle:[[13,4],[2,11],[13,-11]],bowl:[[10,7],[-11,0],[14,10]],trapeze:[[10,7],[4,-15],[15,-10]],
   lunar:[[12,7],[-9,8],[21,-4]],stars:[[12,7],[4,18],[0,-19]],gravity:[[12,7],[-11,-6],[20,9]]
 };
 function arm(far){
   const s=far?1:-1,d=far?-1:0;
   const shoulder=at(top,back*s*(.68*width+1),4+s);
   const [rest,load,strike]=hands[m]||hands[k.drill[0]];
   let aim=along(along(rest,load,u),strike,r);
   if(far){
     aim=[-5+9*back-13*r+8*u,12+4*move-7*u];
     if(n===27&&!(f.second||m==='scramble'))aim=[-10,10];
     if(n===26)aim=[17+8*move,30-9*r];
     if(n===29)aim=[10-14*r,12-19*u];
     if(n===31)aim=[14-10*r+2*u,13+4*move-6*u+6*r];
     if(n===35)aim=[-15,1+7*wave-7*action];
   }
   if(n===27&&f.second&&m!=='shackle'&&m!=='butt')aim=[6+9*s*move,19-6*r];
   const target=at(shoulder,aim[0]+s*4*move+4*v,aim[1]+sway*.45-4*v);
   if(n===27&&target[1]>-6){target[0]+=8;target[1]=-6;}
   const {mid:elbow,end:hand}=ikp(shoulder,target,bicep,fore,far?-1:1);
   const sleeve=n===35?(far?M.motley:V):n===31?M.ash:n===30&&cool?I:coat;
   const cuff=n===30&&cool?I:n===35?B:n===26?U:n===31?A:n===27?H:n===28?Y:trim;
   stem(shoulder,elbow,3.65*mass,2.3*mass,sleeve,d);
   if(n===25||n===28||n===35||n===29){
     const trimPoint=along(shoulder,elbow,.6);
     cut(shoulder,[[-5,-1],[-3,-4],[1,-5],[5,-1],[4,2],[2,4],[-3,3]],sleeve,angOf(shoulder,elbow),d+.3);
     line(at(trimPoint,-2,0),at(trimPoint,2,1),trim[3]);
     if(!far&&n===35)accent(shoulder,G[4],D[4]);
     if(!far&&n===28)detail(shoulder,[[-3,1],[-1,-2],[2,-3],[4,-2]],D[4]);
     if(!far&&n===25)detail(shoulder,[[-2,1],[0,-2],[2,0],[0,2]],X[5]);
   }
   stem(elbow,hand,2.8*mass,1.8*mass,cuff,d);
   if(n===30||n===23){
     const pad=n===30?(far&&!cool?hot:S):A;
     for(let i=1;i>=0;i--){
       const p=at(shoulder,0,i*4);
       cut(p,[[-6*mass,0],[-3*mass,-5*mass],[2*mass,-5*mass],[5*mass,-1],[6*mass,4],[1,3],[-5*mass,6]],pad,90,d);
       line(at(p,-5*mass,4),at(p,1,2),n===30?cool?I[4]:F[2]:D[3]);
     }
     if(n===30){
       for(let i=0;i<3;i++){
         const bone=at(shoulder,-6+i*5,-5);
         cut(bone,[[-3,1],[-8,-8-i],[-5,-7],[2,-2],[3,1]],cool?I:K);
       }
       gem(shoulder,3.5,cool?O:hot);
       line(at(shoulder,-1,-2),at(shoulder,-1,1),cool?I[4]:F[4]);
       for(const s of [-1,1])line(at(shoulder,s*4,2),at(shoulder,s*6,0),K[2]);
     }else{
       detail(shoulder,[[-5,1],[-1,-4],[4,-1],[0,3],[-5,1]],D[2]);
       gem(shoulder,2.3,K);accent(shoulder,G[4],D[4]);
     }
   }
   if(n===27){
     detail(shoulder,[[-3,-1],[-2,-3],[2,-3],[4,0]],A[5]);
     const p=along(shoulder,elbow,.5);
     line(at(p,-3,0),at(p,2,2),A[4]);
     dot(at(p,-1,1),INK);dot(at(p,1,2),INK);
   }
   if(n===33||n===36){
     const p=along(elbow,hand,.76);
     stem(at(p,-2,0),at(p,2,-1),1.8,1.5,n===33?Y:K,d);
     dot(at(p,0,-1),D[5]);
   }
   if(n===31){
     const band=along(elbow,hand,.73);
     stem(at(band,-2,-1),at(band,2,1),1.3,1.1,D);
     line(at(shoulder,-3,-1),at(shoulder,1,-2),K[4]);
   }
   const fist=n===30?S:n===31?L:n===26?U:n===27?A:n===28?W:flesh;
   gem(hand,2.4*mass,fist,d);dot(at(hand,1,0),fist[1]);
   return hand;
 }
 const farHand=arm(true);
 const hipL=at(hip,-width*.76,2),hipR=at(hip,width*.76,2);
 const pauldron=at(top,-width,1),pec=at(top,width,2);
 cut([0,0],[hipL,at(hipL,2,-7),at(pauldron,-1,5),pauldron,at(top,1,-1),pec,at(pec,2,7),at(hipR,-1,-6),hipR],bodyColor);
 cut(top,[[-width+1,0],[-3,-2],[3,-2],[width,2],[width-2,6],[2,10],[-3,7]],n===23?P:n===26?U:n===30?S:trim);
 const waistband=at(hip,0,-2);
 stem(at(waistband,-width*.88,-1),at(waistband,width*.9,0),1.9,1.45,n===26?T:H);
 gem(at(waistband,back*4,0),2,n===27?S:D);
 if(n===25){
   const left=at(hip,-20-curl,27+sway-toss),right=at(hip,11,29-5*action);
   cloth(at(hip,-6,1),at(hip,6,1),left,right,C,6,0);
   const edge=(t,h)=>at(along(left,right,t),0,h);
   line(edge(0,-1),edge(1,-1),D[4]);
   for(let i=0;i<4;i++){
     path([edge(i/4,-5),edge((i+.5)/4,-3),edge((i+1)/4,-5)],X[4]);
     dot(edge((i+.5)/4,-5),D[5]);
   }
   const tie=at(hip,-4,-1);
   ribbonPath([tie,at(tie,-7,-1+sway),at(tie,-13-toss,6+sway),at(tie,-19-curl,3+sway)],[4,4,3,1],X);
   gem(tie,2.5,D);
   for(let i=0;i<4;i++)dot(at(hip,1,-5-2*i),Y.at(-1));
 }
 if(n===28&&f.second){
   cut(center,[[-9,6],[-9,-2],[-3,-8],[7,-8],[14,-3],[18,4],[15,13],[7,16],[-1,15],[-6,11]],X);
   path([at(center,3,-5),at(center,8,-2),at(center,5,3),at(center,10,7)],C[2]);
   line(at(center,3,1),at(center,4,5),P[4]);
 }
 if(n===26){
   cut(center,[[-7,-7],[-1,-5],[7,-6],[11,-3],[8,4],[3,6],[-5,4]],T);
   for(let i=0;i<5;i++)line(at(center,-3+i*2,-5),at(center,2+i,3),T[4]);
   thread(at(center,-5,0),at(center,10,-2),D[5],5);
   gem(at(center,4,4),2,O);
 }
 if(n===27){
   const knot=at(hip,-6,-3);
   for(const i of [-1,1]){
     const p=at(knot,-12-curl,3+i*5+sway-toss);
     ribbonPath([knot,at(knot,-6,1+i*2),p,at(p,-3,3*sway*.5)],[3,3,2,1],i>0?H:A);
     gem(p,1.4,D);
   }
 }
 if(n===27||n===23){
   const bound=n===27&&!f.second&&m!=='scramble';
   for(let i=0;i<(bound?4:2);i++){
     const start=at(top,-width,3+i*3),end=at(top,width-1,i*3+7-6*(i%2));
     stem(start,end,1.7,1.3,bound?H:A);
     gem(along(start,end,.67),1.8,S);
   }
   if(bound)link(at(top,-width,13),at(top,width,1),S,3);
 }
 if(n===30){
   cut(center,[[-10,-7],[0,-4],[10,-8],[12,-1],[11,5],[3,12],[-6,8]],K);
   for(const s of [-1,0,1]){
     const q=at(center,s*4,0);
     cut(q,[[-2,-4+s],[0,-6+s],[2,-3],[1,6],[-1,6]],cool?I:hot);
     line(at(q,0,1-2*sin(a+s)),at(q,0,5),cool?I[4]:F[3]);
   }
   cut(hip,[[-10,-2],[5,-2],[8,5],[4,12],[-5,10],[-10,7]],cool?I:S);
   line(at(hip,-8,5),at(hip,6,6),G[3]);
   detail(hip,[[-8,0],[-2,2],[5,0]],K[2]);
   detail(hip,[[-6,4],[-2,7],[3,4]],cool?O[2]:K[1]);
   accent(at(hip,-2,5),cool?O[4]:F[4],cool?O[3]:F[2]);
 }
 if([28,33,36].includes(n)){
   cut(top,[[-7,-3],[-4,-6],[1,1],[6,-3],[5,5],[2,12],[-1,7]],Y,90,0);
   gem(at(top,2,4),2,n===28?C:O);
 }
 if(n===33||n===36){
   const anchor=at(top,4,6),pendant=at(hip,-2-sway,-3);
   thread(anchor,pendant,D[4],6+curl*.6);
   gem(pendant,2.4,D);dot(pendant,n===33?X[4]:O[3]);
 }
 if(n===31){
   const wire=at(hip,-4,-6),bottle=at(hip,-5-sway-curl*.7,3);
   line(wire,bottle,D[4]);gem(bottle,3.4,T);
   detail(bottle,[[-2,0],[0,1],[2,0]],M.hex[4]);dot(at(bottle,-1,-1),I[4]);
   line(at(bottle,-1,-3),at(bottle,1,-3),D[5]);
 }
 if(n===35){
   for(let i=0;i<3;i++)detail(at(top,0,6+i*2),[[-3,-1],[0,1],[3,-1]],i===2?B[1]:B[2]);
   line(at(top,0,6),at(top,0,10),B[3]);
   for(let i=-1;i<=1;i++)cut(at(hip,3*i,1),[[-2,0],[2,0],[i*2-sway,5+i]],i?V:X);
 }
 stem(at(top,0,2),face,3.8*mass,3.4*mass,flesh);
 if(n===26||n===25){
   for(let i=0;i<4;i++){
     const q=at(face,-5+i*2,-5);
     const end=at(q,-17-i*3-R(7*r)-curl,22-i*4+sway+3*cos(a+i)-toss);
     const bend=at(along(q,end,.72),0,sin(a-i)*2-toss*.48);
     ribbonPath([q,at(q,-7,6),bend,end],[6,5,3,1],hair);
     line(at(q,-4,4),at(q,-7,7),hair[4]);
     if(i%2)line(bend,along(bend,end,.78),hair.at(-2));
   }
 }
 if(n===29){
   for(const side of [-1,1]){
     const stemQ=at(face,side*2,-4),end=at(face,side*(10+sway)-curl,-24+3*side+toss*.45);
     ribbonPath([stemQ,at(stemQ,side*4,-10),end],[3,2,1],Y);
     for(let i=0;i<4;i++){const q=along(stemQ,end,.42+i*.14);line(q,at(q,side*3,-4),D[4]);}
   }
   for(let i=-1;i<=1;i++)cut(at(top,i*5,4),[[-5,-7],[-2,-5],[0,-7],[4,-3],[2,5],[0,9],[-4,5]],W);
   const stole=at(hip,4-sway,18-toss);
   ribbonPath([at(top,1,6),at(hip,1,-5),at(hip,4,4),stole],[5,6,6,4],X);
   accent(at(stole,0,-4),Y[4],D[5]);gem(at(top,2,8),2.4,D);
 }
 if(masks[n])paintMask(g,at(face,-6,-7),masks[n],faceColors);
 if(n===23){
   cut(face,[[-7,-1],[-8,-7],[-4,-10],[3,-10],[6,-6],[7,-3],[0,-4],[-4,1]],M.wine);
   line(at(face,-4,-5),at(face,6,-4),D[4]);
   detail(face,[[-1,1],[2,1],[4,2]],P[2]);line(at(face,0,-1),at(face,3,-1),F[3]);
   dot(at(face,2,-1),W[5]);line(at(face,1,4),at(face,3,4),A[4]);
   cloth(at(face,-7,-6),at(face,-5,-3),at(face,-20+curl,-5+sway-toss),at(face,-25+curl,1+sway-toss),C,2,2);
 }
 if(n===25){
   cut(face,[[-8,-3],[-7,-10],[-9,-13],[-5,-13],[-2,-11],[2,-10],[4,-5]],C);
   for(let i=0;i<3;i++){const q=at(face,-10+i*4,-13-i*2);line(q,at(face,-4,-6),Y[3]);gem(q,1.5,D);}
   gem(at(face,-5,-5),3,X);
   line(at(face,-2,-2),at(face,4,-2),X[3]);dot(at(face,3,-2),O[4]);
   gem(at(face,-3,1),1.7,D);line(at(face,-3,2),at(face,-3-sway,5),Y[3]);
 }
 if(n===26){
   for(let i=0;i<5;i++){
     const q=at(face,-7+i*3,-5);cut(q,[[-2,1],[-3,-7+i%2*3],[0,-4],[2,2]],D);
   }
   gem(at(face,1,-5),2,O);
   line(at(face,3,-2),at(face,6,-2),O[3]);dot(at(face,5,-2),I.at(-1));
   detail(face,[[2,0],[4,1],[6,1]],U[4]);
 }
 if(n===27){
   cut(face,[[-9,0],[-8,-7],[-3,-10],[5,-9],[10,-4],[11,-2],[1,-4],[-4,-3],[-5,3]],A);
   path([at(face,-5,3),at(face,4,7),at(face,9,5),at(face,10,-3)],K[3]);
   for(let i=0;i<4;i++){line(at(face,3*i,-3),at(face,3*i,5),S[4]);}
   line(at(face,1,-1),at(face,5,-1),F[2]);dot(at(face,4,-1),F[4]);
   detail(face,[[-8,-3],[-4,-6],[5,-6],[9,-4]],S[4]);
   for(const i of [-6,0,6])dot(at(face,i,-5),G[4]);
   detail(face,[[-4,3],[2,5],[8,5]],A[5]);
   line(at(face,2,2),at(face,4,2),B[3]);
   for(let i=0;i<3;i++){
     const q=at(face,i*5-2,-7);cut(q,[[-2,1],[0,-6],[2,1]],S);
   }
 }
 if(n===28){
   cut(face,[[-14,-4],[-11,-8],[-6,-8],[-7,-13],[2,-14],[8,-10],[10,-9],[15,-12],[10,-5],[5,-3]],Z);
   path([at(face,-11,-6),at(face,5,-4),at(face,11,-7)],D[4]);
   const plume=at(face,-4,-7);
   const shaft=[plume,at(plume,-8,-8),at(plume,-18,-9+sway-toss*.6),at(plume,-30-curl,-3+sway*2-toss)];
   ribbonPath(shaft,[3,8,6,1],X);
   for(let i=0;i<3;i++){
     const q=along(shaft[1],shaft[2],i/3);
     line(at(q,0,1),at(q,-4,3),X[2]);
   }
   path(shaft,W[3]);gem(plume,2.5,D);
   const mouth=at(face,6,1),rad=5+(m==='latch'?5*r+2*u:0)+.4*wave;
   gem(mouth,rad+1,C);gem(mouth,rad*.72,K,-2);
   for(let i=0;i<9;i++){
     const d=dir(i*40+sway*5);line(add(mouth,d,rad*.8),add(mouth,d,rad*(.39+.1*wave)),B[3]);
   }
 }
 if(n===30){
   cut(face,[[-11,-2],[-8,-11],[-3,-14],[6,-11],[9,-5],[7,3],[4,8],[-4,7],[-8,4]],K);
   cut(face,[[-8,-7],[3,-9],[11,-5],[6,-2],[4,2],[3,8],[0,5],[-3,0]],cool?I:S);
   cut(face,[[-4,-3],[7,-5],[6,-2],[1,-1]],cool?O:hot);
   line(at(face,2,-3),at(face,6,-4),G[4]);
   for(let i=0;i<3;i++)line(at(face,-1+i*2,i*.6),at(face,i*2,2+i),K[1]);
   detail(face,[[-9,-5],[-7,-10],[-3,-12],[1,-11]],S[4]);
   for(const i of [-1,1]){
     const q=at(face,i*7,-6);
     cut(q,[[-4,4],[2,-1],[6,-9],[4,-17],[9,-9],[6,-1],[2,4]].map(([x,y])=>[x*i,y]),i===1&&!cool?hot:A);
   }
   if(!cool){flare(at(face,-5,-12),12+R(3*wave));flare(at(face,-1,-11),8+sway);}
   for(let i=0;i<3;i++){
     const t=(a/PI+i/3)%1;
     const p=at(face,-3-14*t+4*cos(a+i*.7)-curl,-12-21*t);
     line(p,at(p,1,2),cool?O[3]:t<.35?G[4]:F[2]);
   }
 }
 if(n===35){
   for(let i=-1;i<=1;i++){
     const q=at(face,i*3,-6);
     const tip=at(q,i*11-curl,-7+i*i*5+R(3*cos(a+i))-toss*i*.55);
     ribbonPath([q,at(q,i*4,-10),tip],[6,6,1],i===0?G:i===1?X:V);
     gem(tip,2.2,G);dot(at(tip,0,2),D[3]);
   }
   detail(face,[[-5,-4],[-1,-5],[3,-4]],B[3]);line(at(face,-3,-1),at(face,1,-1),INK);
   dot(at(face,-2,-1),F[3]);dot(at(face,1,-1),F[4]);
   line(at(face,-1,2+sway*.5),at(face,3,2+sway*.5),B[3]);
 }
 if(n===33){
   cut(face,[[-7,-5],[-7,-13],[-6,-15],[3,-15],[5,-6],[10,-5],[8,-3],[-12,-2],[-13,-4]],K);
   line(at(face,-7,-7),at(face,4,-8),X[4]);line(at(face,3,-1),at(face,5,-1),O[3]);
   detail(face,[[-6,-9],[-6,-13],[2,-14]],K[5]);
   gem(at(face,-5,-8),2,X);dot(at(face,-5,-8),Y[3]);
   const tie=at(face,-7,-5);
   ribbonPath([tie,at(tie,-5,-1+sway),at(tie,-11-curl,4+sway-toss)],[3,3,1],X);
 }
 if(n===36){
   const cap=at(face,-6,0);
   cut(cap,[[-7,-1],[-4,-10],[3,-15],[11,-13],[6,-11],[8,-7],[5,1],[2,4],[-4,5]],Z);
   detail(cap,[[-6,-2],[-3,-10],[3,-13],[8,-13]],D[4]);
   accent(at(cap,-1,-8),W[4],O[3]);
   const angle=90+sway*3+u*26+r*(m==='stars'?24:-12);
   const end=tube(cap,angle,24,6,D,O,K);
   gem(end,4.5,O);
   const pupil=at(end,1+R(wave),R(cos(a)-u));
   gem(pupil,1.8+1.1*u,K,-1);line(at(pupil,-1,-1),at(pupil,0,-2),W.at(-1));
   link(at(cap,-2,3),at(cap,9,0),D,7+sway);
   if(m==='lunar')hit(end,end,5);
 }

 const hand=arm(false);
 const angle=R(91+57*u-14*r+4*move+sway);
 const screen=(q,a,x,y=0)=>add(add(q,dir(a),x),dir(a-90),y);
 const rod=(h,deg,len,w,metal)=>{const end=add(h,dir(deg),len);stem(h,end,w,w,metal);return end;};
 if(n===23){
   const backward=m==='recoil'&&u+r>.28;
   const shoulder=at(top,backward?-11:1,10);
   const theta=backward?-101+19*u:78+4*move+8*wave+u*(m==='cannon'?18:-18)+r*12;
   const end=tube(shoulder,theta,32,6,D,live?F:K,K);
   const p=along(shoulder,end,.9);
   const barrel=(x,y)=>screen(shoulder,theta,x,y);
   line(barrel(12,-4),barrel(23,-4),S[4]);
   line(barrel(12,3),barrel(23,3),K[1]);
   for(let i=0;i<3;i++){
     const x=14+3*i;
     line(barrel(x,-2),barrel(x-1,1),INK);
     line(barrel(x+1,-2),barrel(x,1),K[4]);
   }
   line(barrel(33,-3),barrel(33,3),INK);
   if(!live&&f.atk>=0&&j>8&&j<13){
     const rise=(j-8)*3;
     const q=barrel(3+31+sway,-rise);
     ribbonPath([end,at(q,-3,rise*.5),q,at(q,5,-2)],[2,4,3,1],K);
   }
   for(let i=0;i<3;i++){
     const q=at(along(shoulder,p,.25+i*.22),0,-4);dot(q,S[5]);dot(at(q,1,0),S[3]);
   }
   const edge=at(p,0,5);
   rod(edge,theta-12,14,1.8,S);
   if(live){
     cut(end,[[0,-4],[10,-8],[8,-3],[17,0],[9,2],[14,5],[2,4]],F,theta);
     line(end,add(end,dir(theta),12),G.at(-1));
   }
   if(!backward)hit(along(shoulder,end,.7),end,6);
   else{
     const point=sword(hand,96-12*r,24,3,S);
     hit(hand,point,5);trail(hand,22,153,87,5);
   }
 }
 if(n===25){
   const theta=m==='mend'?154+14*r:m==='stitch'?91+u*44+19*r:93+u*30-5*r;
   const end=rod(hand,theta,25,1.35,S);
   const needleEye=add(hand,dir(theta),-5);
   line(needleEye,at(end,0,-1),W[4]);gem(needleEye,1.8,G);
   dot(needleEye,C[0]);line(screen(hand,theta,3,1),screen(hand,theta,9,1),D[5]);
   thread(needleEye,at(center,-13,-2),X[5],11+sway+curl);
   if(live&&m==='stitch'){
     for(const i of [-1,1])thread(end,at(end,19,i*19),C[5],sway);
   }
   hit(hand,end,3);
 }
 if(n===26){
   const sling=m==='anchor',reach=cond(sling,38*r+11*u);
   const theta=R(sling?Math.max(minAngle(hand,reach+25,18),72+131*u+(live?(7-j)*29:19*r)):Math.max(minAngle(hand,26,16),69+sway));
   const grip=add(hand,dir(theta),reach);
   link(hand,grip,A,4*(1-action));
   const tip=rod(grip,theta,24,2.6,K);
   gem(grip,3,A);
   for(const s of [-1,1]){
     const steel=pts=>cut(grip,pts.map(([x,y])=>[x,y*s]),S,theta);
     steel([[22,-1],[27,1],[25,9],[19,15],[21,19],[10,17],[17,10],[17,13],[21,8]]);
     steel([[4,-1],[4,9],[7,10],[7,-1]]);
     path([[25,2],[23,8],[19,13],[17,16]].map(([x,y])=>screen(grip,theta,x,y*s)),s===1?S[4]:S[6]);
     gem(screen(grip,theta,5,8*s),1.7,D);
     if(sling)hit(tip,screen(grip,theta,16,14*s),6);
   }
   gem(tip,3,D);
   if(sling){trail(hand,reach+25,theta+56,theta,6);hit(grip,tip,5);}
   else if(m==='splinters'){
     const point=at(farHand,12,-7);hit(farHand,point,5);
     if(live)for(const s of [-1,0,1])cut(farHand,[[0,1],[6,-2],[16,0],[4,2]],U,124+s*17);
   }else{
     const p=at(hip,18,8);hit(p,tip,8);trail(hip,27,110,20);
   }
 }
 if(n===27){
   const shackle=m==='shackle',chest=at(top,0,6);
   if(!f.second&&!shackle&&m!=='scramble'){
     link(hand,farHand,S,5);link(at(chest,-6,3),hand,A,8);
   }else{
     const len=shackle?16+44*r:8;
     const a=Math.max(minAngle(hand,len,5),48+137*u+37*r+(live?(7-j)*17:0));
     const q=add(hand,dir(a),len);
     link(hand,q,S,Math.min(8-7*r,Math.max(0,-hand[1]-8)));gem(q,shackle?4:2,A);gem(q,shackle?2:1,K);
     if(shackle){trail(hand,15+44*r,a+36,a);hit(along(hand,q,.5),q,5);}
   }
   if(m==='butt'){trail(face,11,148,61);hit(face,at(face,9,-3),8);}
   if(m==='scramble'){
     const claw=at(hand,9,0);
     for(let i=0;i<3;i++)stem(at(hand,0,i*2),at(claw,2-i,i-1),1.7,.55,B);
     trail(hand,10,120,31);hit(face,claw,7);
   }
 }
 if(n===28){
   if(m==='latch'){
     const snout=at(face,6,1),to=at(snout,38*r,7*r);
     const curve=[snout,at(along(snout,to,.5),0,sway),to];
     ribbonPath(curve,[6,4,2],X);gem(to,3,C);hit(snout,to,5);
   }else{
     const whip=m==='whip',reach=whip?38*r:0;
     const theta=whip?85+82*u+cond(live,(7-j)*22):102+u*19-11*r+sway;
     const h=add(hand,dir(theta),reach);
     if(reach>0){
       const p=at(along(hand,h,.45),0,4*wave);
       ribbonPath([hand,p,h],[5,4,3],X);
       for(let i=1;i<=5;i++)gem(along(hand,h,i/6),1.5,X);
     }
     const end=sword(h,theta,39,1.65,Y);
     const basket=(x,y)=>screen(h,theta,x,y);
     path([basket(2,5),basket(-1,7),basket(-6,6),basket(-8,2),basket(-6,-2)],G[3]);
     line(basket(-4,5),basket(6,0),D[4]);gem(basket(-7,0),1.8,X);
     gem(at(h,0,2),3,D);
     if(whip)trail(h,38,theta+40,theta,5);
     else if(live){
       line(at(end,-28,-2),at(end,3,-1),O[3]);line(at(end,-10,2),end,O.at(-1));
     }
     hit(h,end,4);
   }
 }
 if(n===29){
   const snout=at(face,4,0);
   const theta=59+sway-21*u+26*r;
   let p=snout;
   if(m==='proboscis'){
     const end=add(snout,dir(theta),16+58*r),mid=at(along(snout,end,.5),0,6-6*r);
     ribbonPath([snout,mid,end],[4,3,1],D);
     line(mid,end,Y[3]);trail(snout,16+58*r,theta-21,theta,4);
     hit(snout,end,4);
   }else{
     for(let i=0;i<5;i++){const q=add(p,dir(theta-i*30),4);line(p,q,D[4]);p=q;}
     if(m==='fold'){
       moth(true);const edge=at(top,21,9);hit(at(edge,-2,-17),at(edge,-2,18),9);
     }else{hit(hand,hand,5);if(live)gem(hand,4,O);}
   }
 }
 if(n===30){
   const tilt=m==='temper',ang=R(Math.max(minAngle(hand,60,6),90+(tilt?37*r-43*u:83*u-18*r)+sway+cond(live&&m==='smash',(7-j)*18)));
   const metal=cool?I:hot;
   sword(hand,ang,56,5.5,metal);
   cut(hand,[[9,-4],[17,-8],[39,-6],[53,-6],[60,0],[51,1],[22,-1]],cool?I:S,ang);
   const edge=(x,y)=>screen(hand,ang,x,y);
   path([edge(13,-4),edge(19,-6),edge(43,-4),edge(54,-3)],cool?O[4]:S[6]);
   path([edge(13,0),edge(19,-3),edge(23,0),edge(31,-2),edge(40,0),edge(52,-1)],cool?O[2]:E[2]);
   line(edge(21,1),edge(50,2),cool?O[4]:F[3]);
   const glint=edge(14+R(17*(1-cos(a))),1);
   line(glint,at(glint,0,-2),cool?I.at(-1):F[4]);
   for(const s of [-1,1]){
     cut(hand,[[1,1],[1,10*s],[9,12*s],[6,6*s],[15,5*s]],S,ang);
     gem(screen(hand,ang,4,-7*s),2,metal);
   }
   const tip=screen(hand,ang,58);
   if(!tilt){
     trail(hand,57,ang+53,ang,7,cool?O:F);hit(screen(hand,ang,7),tip,7);
   }else{
     const vent=at(top,12,-1);
     if(live)for(let i=0;i<3;i++)cut(at(vent,5*i,-5*i),[[-4,1],[-1,-7],[-2,-11],[1,-7],[6,-12],[4,1]],I);
     hit(vent,vent,7);
   }
 }
 if(n===31){
   const q=at(face,6,2);
   if(m==='jet'){
     const back=at(hip,-21,-26);
     if(live){
       cut(back,[[-1,-2],[-21,-12],[-16,-4],[-34,-3],[-15,2],[-24,6],[-2,4]],Q);
       line(back,at(back,-23,-3),J[4]);
     }
     const p=at(hand,6,0);trail(hand,10,141,39,5);hit(face,p,8);
   }else if(m==='drip'){
     const p=at(hand,3,5);gem(p,2.7,Q);line(hand,p,J[3]);hit(hand,p,4);
   }else{
     cut(q,[[-1,-4],[4,-2],[6,3],[2,4],[-2,2]],J);
     gem(at(q,4,1),2,K);
     if(live)line(at(q,2,0),at(q,11,1),Q.at(-1));
     hit(q,at(q,5,1),4);
   }
 }
 if(n===33){
   if(m==='lunge'){
     const q=sword(hand,angle,38,2.3,K);
     line(hand,q,O[3]);trail(hand,37,angle+32,angle,5);hit(hand,q,4);
   }else{
     const a=173-63*r+26*u;
     const o=rod(hand,a,12,1.5,D);
     cut(o,[[-8,-3],[-6,-6],[4,-6],[9,-3],[9,2],[6,6],[-4,6],[-8,3]],D,a);
     cut(o,[[-7,-2],[-4,-4],[4,-4],[7,-2],[7,2],[4,4],[-4,4],[-7,2]],I,a);
     const ghost=at(o,R(wave),0);
     detail(ghost,[[-2,-1],[-1,-2],[1,-2],[2,0],[0,3],[-2,0]],O[2]);
     line(at(ghost,-1,0),at(ghost,1,0),INK);
     dot(at(ghost,1,0),O[4]);
     line(at(o,-3,0),at(o,1,-4),W.at(-1));hit(o,o,5);
   }
 }
 if(n===35){
   if(m==='trapeze'){
     // The brackets stay fixed in the room while the artist swings
     // through the 23 px of authored advance on keys 5 through 8.
     const hub=[18-R(23*Math.max(0,Math.min(1,(f.j-4)/4))),-158];
     stem(at(hub,-21,0),at(hub,21,0),3,3,H);
     line(at(hub,-20,-2),at(hub,20,-2),A[5]);
     for(const side of [-1,1]){
       const q=at(hub,side*17,0),grip=side>0?farHand:hand;
       stem(q,at(hub,0,-10),2,1,A);
       link(q,grip,A,1);gem(q,3,D);gem(q,1,K);gem(grip,2,D);
     }
     gem(at(hub,0,-10),5,G);gem(at(hub,0,-10),3,C);
     const end=at(hand,13,6);stem(hand,end,3,2,S);
     const shoe=at(hip,9,17);
     stem(at(hip,1,7),shoe,3,3,H);const spur=rod(shoe,84,12,2,S);
     hit(shoe,spur,6);trail(shoe,14,37,109);
   }else{
     const x=R(22+8*u+8*r);
     for(let i=0;i<3;i++){
       const angle=a+i*2*PI/3;
       let q=at(top,x*sin(angle),-3-25*Math.max(0,cos(angle))+R(8*Math.min(0,cos(angle))));
       if(cos(angle)<0)q=at(q,0,14);
       if(Math.abs(q[0]-face[0])<12&&q[1]>face[1]-16&&q[1]<face[1]+15)q=at(q,(q[0]-face[0]<0?-1:1)*12,-3);
       if(i===0&&(action>.1))q=along(q,at(hand,5,-4),Math.min(1,action*1.4));
       paintMask(g,at(q,-5,-5),skull,{a:B[1],b:B[2],w:B[3],c:F[3],k:INK});
       flare(at(q,-1,-5),7+sway);
       if(cos(angle)>.22){
         const ember=at(q,-5*cos(angle),-11-3*sin(angle+i));
         line(ember,at(ember,-2*cos(angle),1),F[3]);
       }
       if(i===0&&!bowl)hit(q,q,5);
     }
   }
 }
 if(n===36){
   const theta=81+sway+43*u-19*r;
   const focus=rod(hand,theta,17,1.5,D);
   const trident=s=>at(focus,s*4,-3);
   for(let s of [-1,1])stem(at(hand,6,0),trident(s),1.4,1,D);
   gem(focus,3,O);
   // Brass planets revolve about the handheld armillary.
   for(const d of [a,a+PI]){
     const satellite=at(focus,(7+4*u)*cos(d),4*sin(d)-3*cos(d));
     gem(satellite,1.5,D);dot(satellite,G[4]);
   }
   if(m!=='lunar'){
     if(live)for(const i of [-1,1])line(at(focus,0,i*7),at(focus,i*6,0),O[3]);
     hit(focus,focus,5);
   }
 }
 // Follow the solved body rather than weapons, cloth, wings or jewellery.
 const midX=(hip[0]+neck[0]+face[0])/3,topY=Math.min(face[1]-7,top[1]-5);
 const half=n===25?11:n===28&&f.second?16:n===33?10:n===35?11:n===29?13:n===26?22:n===23?15:n===36?13:n===27?14:width+5;
 const bottom=mounted?0:n===31?sole-2:n===29?sole-3:sole;
 if(n===31){
   const left=hip[0]-27,upper=Math.min(topY,hip[1]-41-R(7*u));
   return finish([left,upper,face[0]+5-left,bottom-upper]);
 }
 // The rolling projectile owns contact from key six.
 return finish([midX-half,topY,half*2,bottom-topY],bowl?[0,-10]:undefined);
}
function fireDrag(name,r,u){
 const angle={cannon:15,grape:11,recoil:-29,needle:-12,mend:7,anchor:-23,breach:-26,butt:-54,shackle:-28,scramble:-65,fence:-25,latch:-36,
  whip:-23,proboscis:-24,fold:12,smash:-31,slag:-14,temper:13,jet:-26,reflection:20,lunge:-41,bowl:-34,trapeze:-29,lunar:-12};
 return (angle[name]??-14)*r+u*13;
}

// Small-scale details follow the painter's own landmarks before its travel
// transform. A shadow cut sits just below each raised thread of metal.
import {P, G,B,S,K,local,add,mix,polar,PI,TAU,sin,cos} from './_engrave.mjs';
export function inlay(g,o){
 const {line,pen,jewel,ring,dot,poly,chain,rose,E,A,M}=g;
 const Q=local(o),gold=G;
 function wire(C,...p){
   line(C[0],...p.map(a=>add(a,0,1)));line(C[3],...p);
   line(C[5],p[0],mix(p[0],p[1],.52))
 }
 function stone(q,r,C){
   const F=local(q);
   poly(K[0],F(0,-r-2),F(r+1,0),F(0,r+3),F(-r-1,0));
   poly(C[2],F(0,-r),F(r,0),F(0,r+1),F(-r,0));
   poly(C[4],F(0,-r),F(0,1),F(-r,0));line(C[5],F(-r+1,-1),F(-1,-r+1));
   line(C[3],F(1,1),F(r-1,0));dot(C[5],F(-1,-2),2,2)
 }
 function ribs(C,n,x,y,gap,l){
   for(let i=0;i<n;i++){
     const v=y+i*gap;
     wire(C,Q(x-l,v-4),Q(x-2,v),Q(x,v+3),Q(x+3,v),Q(x+l,v-5))
   }
 }
 function leaves(C,n,r,u,start=-PI){
   for(let i=0;i<n;i++){
    const a=start+i*TAU/n;
    pen(polar(o,a,r),polar(o,a+.17,u),2.5,C,-1.4,'leaf');
    line(C[4],polar(o,a,r),polar(o,a+.12,(r+u)/2))
   }
 }
 function studs(C,n,r,a=0){
   for(let j=0;j<n;j++)jewel(polar(o,a+TAU*j/n,r),2,C)
 }
 function bail(C,n,r){
   ring(o,r,r,C);ring(o,r-2,r-2,C);studs(C,n,r-1);
 }
 function drape(C,l,r,y,t,z=G){
   chain(Q(l,y),Q(r,y),t,C,2);
   stone(Q((l+r)/2,y+t+3),3,z)
 }
 function quill(x,y,dx,dy,C){
   const a=Q(x,y),b=Q(x+dx,y+dy);
   pen(a,b,4,C,-2,'leaf');line(C[4],a,b);
   for(let j=1;j<4;j++){let q=mix(a,b,j/5);line(C[1],q,add(q,3,1))}
 }
 const r=P.red;
 switch(g.id){
  case 'cinder': // overlapping heat shields, vented down the middle
   ribs(S,4,0,-7,6,14);for(let i=-1;i<=1;i++)wire(P.fire,Q(i*4-2,-6),Q(i*4,4));stone(Q(0,9),4,E);break;
  case 'road':
   for(let f of [-1,1]){wire(P.bark,Q(0,11),Q(8*f,0),Q(6*f,-10));for(let i=0;i<3;i++)pen(Q(6*f,3-5*i),Q(12*f,-2-6*i),2,P.jade,-f,'thorn')}
   stone(o,4,P.soul);break;
  case 'hall':
   drape(G,-18,16,0,11,E);drape(G,-14,12,-1,5,P.tide);
   for(let x of [-9,8])wire(G,Q(x,8),Q(x,14));break;
  case 'alpha':
   for(let j=0;j<5;j++)quill(-9+5*j,-5,-10+j*2,14+3*sin(j),j%2?B:P.blue);
   wire(S,Q(-14,-8),Q(0,-3),Q(13,-7));break;
  case 'rookeries':
   for(let z of [-1,1])for(let i=0;i<4;i++)quill(z*(19+i*3),13-i*5,z*5,9-i,z<0?B:S);
   wire(G,Q(-9,-19),Q(0,-11),Q(10,-21));stone(Q(0,-17),3,E);break;
  case 'chainmarket':
   bail(P.copper,6,14);for(let j=-1;j<=1;j++)wire(G,Q(-5,5*j-1),Q(6,5*j-3));wire(G,Q(-1,-9),Q(1,7));break;
  case 'wharf':
   bail(P.copper,8,14);ring(o,9,9,G);wire(S,Q(0,-8),Q(0,7));wire(S,Q(-8,1),Q(-6,5),Q(0,8),Q(6,5),Q(8,1));jewel(Q(0,-5),3,P.tide);break;
  case 'tanners':
   for(let i=-1;i<=1;i++){const y=i*7;wire(P.leather,Q(-10,y-2),Q(11,y+1));for(let x=-8;x<10;x+=5)line(B[3],Q(x,y-2),Q(x+2,y+1))}
   drape(S,-14,13,0,12,G);break;
  case 'boneyards':
   for(let i=-2;i<=2;i++)quill(i*5,-6,i*2,21-2*i*i,i%2?P.bone:P.plum);
   wire(B,Q(-15,-10),Q(4,-5),Q(13,-8));jewel(o,6,K);jewel(o,4,E);break;
  case 'barracks':
   ribs(P.steel,3,0,-6,6,15);wire(G,Q(-13,-9),Q(0,2),Q(13,-9));stone(o,5,r);break;
  case 'magesrise':
   leaves(P.plum,6,4,16);ring(o,10,10,P.pearl);stone(o,6,E);break;
  case 'dukesrow':
   drape(G,-11,12,-2,7,P.jade);for(let x=-2;x<=2;x++)jewel(Q(x*4,10-x*x),2,P.pearl);stone(Q(0,11),4,P.rose);break;
  case 'approach':
   wire(G,Q(-11,-5),Q(0,6),Q(11,-5));wire(G,Q(-13,-1),Q(0,11),Q(13,-1));stone(Q(0,4),4,r);break;
  case 'cloister':
   for(let z of [-1,1])for(let j=0;j<3;j++)quill(z*2,4*j,z*(13-j*2),-10+2*j,P.pearl);
   stone(Q(0,4),5,P.blue);break;
  case 'undercroft':
   for(let j=0;j<14;j++){let a=j*TAU/14;pen(polar(o,a,27),polar(o,a+.12,21+j%3),2.5,B,1,'thorn')}
   ring(o,28,29,r);break;
  case 'chapel':
   drape(P.copper,-16,14,-3,8,r);for(let z of [-1,1]){ring(Q(z*7,8),4,6,G);jewel(Q(z*7,13),3,G)}
   break;
  case 'stacks':
   bail(G,4,12);for(let j=-2;j<3;j++){let l=8-Math.abs(j)*2;wire(G,Q(-l,j*3),Q(l-1,j*3))}stone(o,3,E);break;
  case 'lab':
   for(let j=-2;j<3;j++)stone(Q(j*7,2-j*j),5-Math.abs(j),j%2?P.pearl:E);
   wire(P.plum,Q(-15,1),Q(0,11),Q(16,0));break;
  case 'aqueduct':
   for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const q=add(o,j*9+(i===0?4:0),i*7);pen(q,add(q,-5,8),4,i?P.steel:P.blue,1,'plate');line(B[4],q,add(q,2,2))}
   break;
  case 'ossuary':
   leaves(B,10,12,21);ring(o,14,14,K);stone(o,7,E);break;
  case 'armoury':
   bail(G,6,14);wire(S,Q(-6,-7),Q(7,7));wire(S,Q(7,-7),Q(-6,7));stone(o,4,A);break;
  case 'conservatory':
   for(let j=0;j<9;j++){let a=TAU*j/9;wire(P.rose,polar(o,a,8),polar(o,a+.16,17));jewel(polar(o,a+.16,17),2,G)}
   break;
  case 'menagerie':
   ribs(P.leather,3,1,-6,6,15);for(let z of [-1,1]){jewel(Q(11*z,-4),4,P.copper);pen(Q(10*z,-2),Q(5*z,12),4,B,z*3,'thorn')}break;
  case 'mirrors':
   for(let i=0;i<10;i++){const a=TAU*i/10;jewel(Q(16*cos(a),23*sin(a)),2,P.pearl)}
   wire(S,Q(-9,0),Q(1,-10));wire(S,Q(-6,4),Q(5,-7));break;
  case 'foundry':
   bail(P.copper,10,19);for(let x=-2;x<=2;x++)wire(G,Q(4*x,-8+x*x),Q(4*x,8-x*x));break;
  case 'clock':
   ring(o,32,32,G);for(let j=0;j<36;j++)wire(j%3?S:G,polar(o,j*TAU/36,31),polar(o,j*TAU/36,j%3?29:25));
   studs(G,12,34);break;
  case 'observatory':
   for(let j=0;j<12;j++){const a=j*TAU/12;wire(P.copper,polar(o,a,23),polar(o,a+.09,27),polar(o,a+.24,24))}
   ring(o,22,21,G);break;
  case 'ramparts':
   for(let j=0;j<4;j++)quill(4,6-j*4,-17-j*2,10-j*3,j%2?P.frost:P.blue);
   stone(Q(2,-2),5,P.sun);break;
  case 'oubliette':
   drape(S,-12,11,-2,10,P.soul);for(let x of [-7,5])pen(Q(x,6),Q(x,17),3,P.pearl,1,'thorn');break;
  case 'keep':
   for(let i=-2;i<=2;i++){jewel(Q(i*6,-3-i*i),3,S);pen(Q(i*6,0),Q(i*7,11-i*i),3,B,-1,'thorn')}
   stone(o,4,r);break;
  case 'spire':
   leaves(G,8,9,18);ring(o,11,11,G);jewel(o,9,K);ring(o,7,7,E);stone(Q(2,0),4,P.violet);break;
  default:throw Error(g.id)
 }
}

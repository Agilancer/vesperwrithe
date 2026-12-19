// Ysra • sphinx with a leonine stride. The near forepaw leaves the floor while the lyre wing opens.
import { forge } from './_print.mjs';
import { P, G, B, K, S, PI, TAU, sin, cos, abs, round, add, mix, dist, local, hinge, polar, shade, clampTo, brace } from './_engrave.mjs';
export const bake=()=>forge('hall',draw);

export function draw(g){
  const { w, M, E, pen, line, dot, ring, rose, chain, foot:strideFoot, key, mark, bones, contact, cut, band, flash, crystal }=g;
  function foot(x,phase,lift,cycles){
    if(g.p.name!=='gavotte')return strideFoot(x,phase,lift,cycles);
    const k=(g.t*24-4)/20,h=k<=0||k>=1?0:abs(sin(PI*(g.t*24-4)/(g.t*24<12?8:12)+(g.t*24<12?0:PI/3)));
    const v=TAU*(k*1+phase),[reach,tuck]=[h*14*cos(v),h*(11+9*sin(v))];
    return [x+reach,-1-tuck]
  }
  // Blend into the authored contact positions before the active frames.
  const [lock]=key(1,{
    sweep:[[8,0],[9,0.13],[10,0.54],[11,1],[14,1],[15,0.88],[17,0.44],[19,0]],
    drive:[[8,0],[9,0.29],[10,0.71],[11,1],[14,1],[15,0.84],[16,0.44],[19,0]]
  });

  const [arch,bow,rake]=key(3,{
    sweep:[[5,-.39,9,-23],[8,-.81,-5,-97],[10,.08,3,-79],[13,.96,26,-4],[16,1.03,31,6]],
    drive:[[8,-.91,32,-17],[10,.16,23,-22],[12,1.18,24,-6],[15,1.23,19,2]],
    idle:[[6,0.15,-6,-21],[12,-0.06,7,18]],
    walk:[[7,0.096,3.42,-13.44],[15,-0.058,-2.1,8.19]],
    resonance:[[5,-0.39,14,-49],[9,0.41,-13,-71],[13,0.79,5,-36],[17,-0.11,-11,-93],[22,0.99,29,3],[28,0.39,18,4],[32,-0.23,-3,-32]],
    glissando:[[5,-0.29,23,-23],[12,0.73,-9,-69],[20,0.92,16,-27]],
    gavotte:[[4,0.69,17,-16],[9,-0.3,2,-59],[12,0.49,23,-29],[19,-0.47,1,-71]],
    signature:[[9,-.52,27,-16],[12,.62,-11,-79],[16,1.17,14,-26],[20,.81,11,-53]],
    cast:[[7,-.47,21,-27],[12,.59,-7,-64]],
    arrival:[[0,-.37,31,-4]],
    hurt:[[1,-.86,-7,-63]],
    spent:[[5,.34,31,-5]],
    ascend:[[7,-.41,-16,-54]],
    fury:[[6,-.21,28,-4],[12,-.63,-17,-79]],
    death:[[4,-.67,3,-38],[12,.71,62,9],[18,.9,81,13]]
  });

  let h=[-62+17*arch,-66+bow*.52+3*cos(2*w)],s=add(h,78+11*arch,-22+bow*.38),n=add(s,15+14*arch,-42+bow*.44+2*sin(w)),Q=local(n,arch*.31),lyre=polar(s,3.71-.006*rake+.08*cos(w),74),tail=add(h,-97,-25+25*sin(w));
  bones([tail,h,s,n],[s,lyre]);
  pen(h,tail,6,M,-37,'wire');
  for(let j=0;j<4;j++)pen(tail,add(tail,-12+7*j,-36),6,G,4,'thorn');
  let paw=add(s,50+12*arch-.14*rake,53+.86*rake);
  if(lock){
    paw=mix(paw,contact(),lock)
  }
  flash(add(paw,-57,-81),add(paw,26,1),10,-23);
  paw=clampTo(paw,-14);
  for(let j=0;j<3;j++){
    let f=foot([-81,-35,19][j],[.5,0,.56][j],13,2),a=j===2?brace(f,s,83):h,k=hinge(a,f,42,42,j===2?1:-1,j===2?3:0);
    if(j===2&&dist(s,a)>1)pen(s,a,14,M,1,'wire');
    pen(a,k,j===2?13:21,j===1?shade(M):M,-4,'plate',.59);
    pen(k,f,10,j===1?shade(M):M,3,'wire');
    band(mix(k,f,.61),f,10,G);
    for(let l=0;l<3;l++)pen(add(f,5*l-7,-7),add(f,6+5*l,-1),5,G,-3,'thorn');
    bones([a,k,f])
  }
  pen(h,s,27,M,3,'wire');
  chain(h,s,37,G);
  pen(s,n,14,P.skin,2,'wire');
  for(let j=0;j<10;j++){
    let q=mix(lyre,s,j/10),tip=add(q,-103+3*j,-47+8*j+5*sin(w-j*.41));
    pen(q,tip,11,j%3?K:G,-13);
    pen(q,mix(q,tip,.51),8,G,-8,'plate');
    bones([q,tip])
  }
  pen(s,lyre,10,G,12,'wire');
  rose(lyre,12,G,E);
  ring(n,30,34,G);
  for(let j=0;j<7;j++)pen(Q(-15+j*5,-12),Q(-44+j*5,38+4*sin(w+j)),7,j%2?M:G,8,'fold');
  cut(Q,P.skin,-10,-14,11,-13,13,-3,18,1,13,4,9,13,-7,9);
  pen(Q(-6,2),Q(9,11),5,P.skin,-2,'plate');
  line(P.skin[4],Q(10,-8),Q(13,-2),Q(17,1),Q(12,2));
  line(K[0],Q(1,-5),Q(6,-3),Q(12,-5));
  dot(B[5],Q(8,-2),4,2);dot(P.tide[1],Q(9,-2),2,2);
  line(P.skin[4],Q(2,0),Q(6,1));
  dot(P.wine[2],Q(10,6),4,1);
  for(let j=-3;j<=3;j++)crystal(Q(5*j,-9),Q(j*9,-37+6*abs(j)),6,G);
  rose(Q(4,-12),8,G,P.tide);
  let socket=brace(paw,add(s,9,3),84),elbow=hinge(socket,paw,45,42,1,2.1);
  pen(socket,elbow,17,M,0,'plate',.64);
  pen(elbow,paw,11,M,2,'wire');
  rose(s,16,G,E);
  band(mix(elbow,paw,.64),paw,12,G);
  bones([s,socket,elbow,paw]);
  for(let j=0;j<4;j++){
    let end=add(paw,27-j*2,6*j-7);
    pen(paw,end,5,G,-6,'thorn');
    bones([paw,end])
  }
  g.inlay(s);
  mark(n,paw,h[0]-18,s[0]+23,n[1]-14)
  // Lyre strings
  if(g.p.name==='resonance'){
    const u=g.i;
    if(u>3&&u<32){
     for(let k=0;k<5;k++)g.line(G[4],add(lyre,-k*9,10+k*12),paw);
     for(let j=0;j<2;j++){
      const start=10+12*j,y=j?-21:-48;
      if(u<start-6||u>start+7)continue;
      let a=[51,y],b=[279,y];
      g.line(S[3],a,b);
      if(u>=start){
       for(let k=0;k<20;k++){
        let v=k/20,r=add(mix(a,b,v),0,5*sin(k*.9+u));
        g.jewel(r,5,E);g.hit(r,11,9)
       }
      }
     }
    }
  }
  // Broken chord
  if(g.p.name==='glissando'){
    const u=g.i;
    if(u>4&&u<=21)for(let j=0;j<3;j++){
     let f=(u-5)/16,q=[56+225*f,-15-j*47-12*(1+sin(f*TAU+j))];
     if(j===1&&u<15)continue;
     g.ring(q,14,9,K);g.ring(q,13,8,E);g.line(G[4],add(q,-7,-5),add(q,3,-7));g.pen(q,add(q,8,-29),3,G,0,'wire');if(u>9)g.hit(q,24,21)
    }
  }
  // Gavotte • horizontal displacement from takeoff and floor clearance
  if(g.p.name==='gavotte'){
    const u=g.i,[dx,alt]=key(2,{gavotte:[[4,0,0],[8,42,31],[12,69,0],[16,52,13],[20,11,44],[24,-46,0]]});
    if(u===12||u===13){g.edge([32,-9],[118,-9],8,E)}
    g.advance=round(dx);g.move(0,-alt)
  }
}

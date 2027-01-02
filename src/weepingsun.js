// The Weeping Sun at the entrance and over every resting place. The corona is
// baked at all three sizes. Only light, liquid and sparks move across the scene.
// Seconds advance at 60 ticks/s. At rest a large tear falls every two seconds.
const {sin:S,cos:C,abs:A,floor:F,round:R,sqrt,pow,min,max,PI}=Math, TA=PI*2;
const limit=x=>max(0,min(1,x)),soft=x=>(x=limit(x),x*x*(3-2*x));
const frac=x=>x-F(x), hash=k=>frac(8234.77*S(17.23*k+2.324));
const colors=['#04030c','#150b12','#2b1919','#7a1608','#6b4421','#c83a0c','#a8721c','#f47a18','#d9a633','#ffc23c','#f7d868','#fff3a8','#fff6c4','#ffffff'];
const large=[-28,-21,-12,-6,0,7,14,22,28],small=[-25,-13,0,13,25];
const widePhase=[.25,.54,.81,.08,.58,.32,.04,.71,.45],smallPhase=[.71,.19,.58,.89,.38];
export const charge=t=>soft(t/.65)*(1-soft((t-2.08)/.72));
// Integrate a smooth change of velocity. Playing the same track backwards
// keeps drops where they were when the player pressed a button.
export function reversal(t) {
 const ramp=x=>x<=0?0:x>=.3?x-.15:x*x/.6;
 return 2*(ramp(t)-ramp(t-2));
}
export function drawSun(ctx,X,Y,bowl,B,q,time,age,flow,blit) {
 const compact=q<.6, active=charge(age), burst=soft((age-1.83)/.24)*(1-soft((age-2.07)/.57));
 const reverse=soft(age/.3)*(1-soft((age-2)/.3)),wind=TA*time/6,hotspot=-.72+.35*S(wind)+active*.52;
 const radius=30,sy=bowl;
 Y+=R(q*(1.8*S(wind*2)-4*active-2*burst));
 // Shade the glass behind the eclipse and leave room to read the falling gold.
 ctx.save();
 const shade=ctx.createRadialGradient(X,Y,26*q,X,Y,77*q);
 shade.addColorStop(0,'#04030c');shade.addColorStop(.44,'#150b12ed');shade.addColorStop(1,'#04030c00');
 ctx.fillStyle=shade;ctx.fillRect(X-78*q,Y-78*q,156*q,156*q);
 ctx.restore();
 aura(X,Y,77*q,.52+.36*active+burst*.12);
 blit(ctx,X,Y,F(time*12)%36);
  const pixel=(x,y,b,w=1,h=1)=>{
    if(w<1||h<1)return;
    ctx.fillStyle=colors[min(13,max(0,R(b)))];ctx.fillRect(R(x),R(y),w,h);
  };
  function twinkle(x,y,l,m=1){
    if(l<1)return;
    for(let k=R(l);k>0;k--){
     const brightness=13-7*(k-1)/l;
     pixel(x-k+1,y,brightness,k*2-1,1);
     const a=max(1,R(k*m));pixel(x,y-a+1,brightness,1,2*a-1);
    }
    if(l>4){pixel(x-1,y-1,12,3,3);pixel(x-1,y,13,3,1);}
  }
  function aura(x,y,r,strength,bright=false){
   if(r<1||strength<.001)return;
   ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=limit(strength);
   const g=ctx.createRadialGradient(x,y,0,x,y,r);
   g.addColorStop(0,bright?'#fff3a8':'#ffc23c');g.addColorStop(.32,'#f47a18a0');g.addColorStop(1,'#c83a0c00');
   ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r+1,2*r+1);ctx.restore();
  }
  const fireX=X+S(hotspot)*q*(radius+2),fireY=Y-C(hotspot)*q*(radius+2);
  aura(fireX,fireY,(16+burst*11)*q,.52+active*.24,true);
  twinkle(fireX,fireY,q*(7+2*S(wind*4)+active*3+burst*10),1.2);
  for(let h=0;h<4;h++){
    let a=TA*h/4-.7+S(wind*3)*.12;
    twinkle(X+q*33*S(a),Y-q*33*C(a),R(q*max(0,C(wind*3+h*PI/2))**11*5));
  }
  // A molten meniscus inside the actual basin, with moving reflected highlights.
  const half=compact?1:3;
  aura(X,sy,B*1.35,.21+.26*active);
  for(let v=-half;v<=half;v++){
   let halfspan=F(B*sqrt(1-(v/(half+.55))**2));
   for(let x=-halfspan;x<=halfspan;x++){
    const l=5.6+1.1*C(x*.42+wind*4+v*5)+.92*S(x*.17+v+wind*3)+1.7*(1-A(x)/B)+1.6*active;
    pixel(X+x,sy+v,l+(v===-half?2:0)-(v===half?3:0));
   }
  }
  for(let h=0;h<6;h++){
   let u=frac(time+h*.153),x=X+(h%2===0?-1:1)*R(B*u);
   pixel(x,sy+R(S(2*h+wind*2)*half*.66),12,compact?1:3);
  }
  // Time along each droplet's trajectory reverses continuously during a save.
  const lanes=compact?small:large;
  lanes.forEach((off,id)=>{
   const primary=off===0, big=primary||id%2===0;
   const f=frac(flow*(primary?.5:big?1:1.5)+(compact?smallPhase:widePhase)[id]);
   const xx=X+R(q*off), start=Y+R(q*(sqrt(max(0,radius*radius-off*off))+3.1)), length=sy-start;
   const fixed=R(q*((big?9.2:4.2)+2*S(wind*3+id)))+1;
   const fall=limit((f-.28)/.58),pool=limit((f-.86)/.14);
   const pos=start+R(fixed+((length-fixed)*(.22*fall+.78*fall*fall)));
   const width=primary?4.05:big?2.6:1.52, bulb=width*q*(compact?1.22:1);
   const suspended=limit(.26+f*2.8);
   const top=R(fixed+(1-soft((f-.39)/.11))*min((pos-start-fixed),8*q)+max(0,1-A(f-.5)*10)*5*q);
   for(let v=0;v<=top;v++){
    const l=limit(v/top),stream=max(0,R(bulb*(1-l)**2.9+q*.2));
    if(v>4)pixel(xx-stream-1,start+v,2,2*stream+3);
    pixel(xx-stream,start+v,8+1.9*S(v*.62+4*wind+id),stream*2+1);
    if(stream)pixel(xx,start+v,12);
   }
   if(pool===0){
    const size=max(.8,bulb*suspended),height=size*(1.3+.65*fall);
    const trail=max(1,R(height*(1.02+1.14*fall)));
    const y0=R(pos);
    for(let v=-trail;v<=F(height*.69);v++){
     if(y0+v>sy+1||y0+v<start)continue;
     const u=v/height;
     const w=max(0,R(size*(u<0?max(0,1+u/(1.4+fall))**1.45:sqrt(max(0,1-1.95*u*u)))));
     if(w>0||fall>.35)pixel(xx-w-1,y0+v,2,w*2+3);
     pixel(xx-w,y0+v,7+1.3*u,2*w+1);
     if(w>0)pixel(xx-w,y0+v,10,w+1);
     if(w>1)pixel(xx+w,y0+v,5);
     if(u<.25)pixel(xx-R(w*.38),y0+v,12+(u>-.6));
    }
    if(big&&fall>.38&&f<.86){
      const tail=R(q*(5+width*fall*3));
      const y2=y0-trail-tail;
      if(y2>start+top+1){
       pixel(xx,y2,7,1,Math.max(1,R(q*4)));
       pixel(xx,y2+1,12);
      }
    }
    if(big){
      aura(xx,pos,max(2,q*9),.3);
      if(primary&&f>.45&&f<.81)twinkle(xx-q,pos-q,max(1,R(3*q*S((f-.45)/.36*PI))));
    }
   }else{
     const r=pool*min(q*14,B-A(xx-X)-2);
     for(const s of [-1,1]){
       pixel(xx+s*r-1,sy,12,max(1,R(3*q)));
       pixel(xx+s*r,sy-1-R(S(PI*pool)*q*(big?6:3)),11);
     }
     if(big)aura(xx,sy,13*q,(1-pool)*.64,true);
   }
  });
  // Sparks on the returning flow draw the eye up from the font.
  if(reverse>.01){
   for(let h=0;h<(compact?10:26);h++){
    let u=frac(2*flow+hash(h)*13),x=q*(38-12*u)*(h%2?-1:1),y=Y+(sy-Y)*(.26+.73*u);
    const f=S(PI*u)*reverse;
    if(f>.22)pixel(X+x+q*4*C(u*6+h),y,6+6*f,1,1+R(3*q*f));
   }
  }
  // Tiny drifting flakes break away from the corona.
  for(let k=0;k<(compact?23:60);k++){
   const v=frac(time*(1+k%3)/6+hash(312+k)),a=(hash(193+k)-.5)*5.14+.16*S(wind+k);
   const r=q*(42+41*v+5*S(k+wind*2));
   const x=X+S(a)*r,y=Y-C(a)*r-q*4*v;
   if(y>sy-3||y<0)continue;
   const l=S(PI*v)*(.72+.28*C(wind*4+k));
   if(l>.16)pixel(x,y,5+l*7,1,1+R(l*.65*q));
   if(l>.95)twinkle(x,y,R(2.5*q));
  }
  if(age>1.85&&age<2.84){
   let s=(age-1.85)/.99, r=q*(36+60*(1-(1-s)**2));
   ctx.save();ctx.globalAlpha=pow(1-s,1.18);ctx.globalCompositeOperation='lighter';
   for(let i=0;i<120;i++){
    const a=TA*i/120,k=i%5===0?5:1;let rad=r+(k>1?2:1);
    const x=X+S(a)*rad,y=Y-C(a)*rad;
    if(y<sy+4||A(x-X)>B)twinkle(x,y,max(1,R(k*q*(1-s))),.9);
   }
   ctx.restore();
  }
  if(compact){
   ctx.save();
   const rad=65+24*active;
   const col=ctx.createRadialGradient(X,Y+4,18,X,Y+4,rad);
   col.addColorStop(0,'rgba(255,160,42,0)');col.addColorStop(.40,'rgba(255,135,21,.35)');col.addColorStop(1,'rgba(255,142,17,0)');
   ctx.globalAlpha=.23+.49*active+.22*burst;ctx.globalCompositeOperation='lighter';ctx.fillStyle=col;ctx.fillRect(X-rad,Y-rad+4,2*rad,2*rad);
   ctx.restore();
  }
  if(burst>.01){
   aura(X,Y,108*q,.15*burst);
   for(let i=-1;i<=1;i+=2){
    const xx=X+i*q*radius,ln=R((58+6*i)*q*burst);
    for(let s=0;s<ln;s++)pixel(xx+s*i,Y,12-8*s/ln);
    twinkle(xx,Y,R(9*q*burst));
   }
  }
}

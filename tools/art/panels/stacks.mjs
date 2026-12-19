// Long Library • The chained codex
export default function panel({P,W,B,T,pick,box,poly,px,chain,dais,bar,post,both,jewel}){

  box(0,256,320,288,0);
  post(160,443,17,77,W);bar(67,468,253,468,8,W);
  both((s,x)=>{
    bar(x(75),281,x(120),281,5,W);chain(x(99),281,73);
    poly(T[0],160,366,x(76),342,x(116),354,x(116),474,x(32),469,160,481);
    for(let i=10;i>=0;i--){
      poly(i%2?B[2]:B[3],160,361+i,x(56),343+i,x(105),350+i,x(105),454+i,x(45),446+i,160,469+i)
    }
    for(let n=0;n<103;n++){
      const y=362+n;
      for(let j=0;j<=104;j++)px(x(j),y-Math.round(Math.sin(j*.022)*18),P.bone[j<6?1:j<18?2:j<78?4:3])
    }
    for(let j=0;j<12;j++)for(let i=14;i<=94;i+=5)if(pick(5))box(x(i),376+j*6-Math.round(Math.sin(.022*i)*18),4,2,W[1]);
    jewel(x(94),354,5)
  });
  poly(T[1],173,435,184,431,185,496,178,488,172,500);dais();
  return ()=>{
    box(320,256,320,288,0);
    for(let x of [400,560]){
      box(x-63,344,126,180,W[0]);
      for(let y of [383,430,477,524]){
        bar(x-65,y,x+65,y,5,W);
        for(let u=x-60;u<x+57;u+=11){
          const h=21+pick(19),A=[W,T,P.royal,P.forest][pick(4)];
          box(u,y-4-h,10,h,A[2]);box(u+2,y-h,7,2,B[4]);box(u+1,y-12,8,1,B[3])
        }
      }
    }
  }
}


// Royal Chapel • The great bronze bell
export default function panel({I,W,B,T,box,px,circle,star,ring,wheel,chain,bar,both,jewel}){

  const bell=(x,y,w)=>{
    const h=Math.floor(w*1.25);
    bar(x,y-10,x,y+h+10,4,I);circle(x,y+h+6,Math.ceil(w/6),B[3]);
    for(let j=0;j<h;j++){
      const d=j/h,u=Math.round(w*(.50+.44*d**4));
      for(let i=-u;i<=u;i++){
        const t=i/u;
        const trim=[2,6,h-6,h-9,Math.round(h*.66)].includes(j);
        px(x+i,y+j,B[trim?5:t<-.78?1:t<-.5?2:t<.2?3:t<.35?5:t<.6?4:2])
      }
    }
    bar(x-w,y+h,x+w,y+h,3)
  };
  ring(160,379,78,T[2],4);ring(160,379,72,B[4]);bar(67,359,253,359,8,W);
  both((s,x)=>{chain(x(42),306,53);bar(x(84),359,x(53),329,4,W)});
  wheel(160,359,29,12);bell(160,375,86);star(160,422,4,28,8,B[2]);jewel(160,422,8);
  return ()=>{
    box(320,256,320,288,0);
    for(let x of [400,560]){
      // the great bell hangs 7 px higher than the small one: its lip clears the floor's back edge
      const up=x===400?0:7;chain(x,256,147-up);ring(x,391-up,16,B[4],3);bell(x,413-up,x===400?44:60);
    }
  }
}


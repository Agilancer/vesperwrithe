// Clockwork Tower • The midnight escapement
export default function panel({I,B,D,box,circle,ring,wheel,chain,bar,jewel}){

  const anchor=(x,y)=>{box(x-9,y,19,12,I[1]);box(x-8,y+1,17,8,I[3]);circle(x,y+6,5,B[3]);circle(x,y+6,2,I[1])};
  box(0,256,320,288,0);
  for(let u of [76,244]){chain(u,256,263);anchor(u,256)}
  wheel(79,479,47,18,I);wheel(233,483,51,20);wheel(160,387,105,36);circle(160,387,94,D[1]);
  for(let i=0;i<60;i++){
    const a=i*Math.PI/30, u=Math.sin(a),v=Math.cos(a);
    bar(160+u*90,387+v*90,160+u*(i%5?85:70),387+v*(i%5?85:70),i%5?1:3)
  }
  ring(160,387,65,B[2]);wheel(160,387,38,12,I);bar(160,387,113,363,4);bar(160,387,194,311,3);jewel(160,387,11);
  return ()=>{box(480,256,160,288,0);chain(560,256,243);anchor(560,256);wheel(560,349,58,22,I);wheel(599,429,29,12);jewel(560,492,24)}
}


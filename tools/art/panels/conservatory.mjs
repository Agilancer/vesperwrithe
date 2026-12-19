// Thorn Conservatory • The grafted briar
export default function panel({B,C,T,pick,box,line,poly,circle,ring,dais,bar,post,oval}){

  box(0,256,320,288,0);
  const vine=(x,y,w,a,n)=>{
    if(x<320 && (x<55||x>265||y<300||y>480))n=0;
    if(x>320 && (x<534||x>586||y>510))n=0;
    if(!n){for(let j=0;j<6;j++)oval(x+6*Math.sin(j),y+6*Math.cos(j),6,6,T[1+pick(3)]);circle(x,y,4,B[4]);return}
    const u=x+Math.round(28*Math.sin(a)),v=y-Math.round(20*Math.cos(a));
    bar(x,y,u,v,w,C);line(x,y,u,v,C[4]);
    poly(C[3],u,v,u-12,v+6,u-19,v-11,u-5,v-6);line(u,v,u-16,v-8,C[4]);
    poly(C[4],u,v,u+13,v+5,u+3,v-5);
    vine(u,v,Math.max(2,w-1),a+.35-pick(7)*.11,n-1);
    if(n===5||n===3)vine(u,v,3,a+(pick(2)?1:-1)*.82,n-1)
  };
  ring(160,391,107,B[2],3);ring(160,391,98,B[3]);post(160,478,59,42);
  for(let i=-3;i<=3;i++)vine(160,479,9,i*.25,8);dais();
  return ()=>{box(480,256,160,288,0);post(560,493,41,51);for(let i=-1;i<=1;i++)vine(560,494,6,i*.32,5)}
}


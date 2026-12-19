// Ossuary Catacombs • The ribs of a giant
export default function panel({P,box,px,circle,chain,dais,post,oval,both,jewel}){

  const H=P.bone;
  const rib=(x,y,w,h,s)=>{
    for(let pass=0;pass<2;pass++)for(let j=0;j<105;j++){
      const a=(j-18)*.0285,u=x+s*w*Math.sin(a),v=y-h*Math.cos(a);
      if(!pass)circle(u,v,Math.max(2,7-Math.floor(j/20)),H[1]);else{circle(u+1,v-1,Math.max(1,5-Math.floor(j/22)),H[3]);px(u+2,v-2,H[4])}
    }
  };
  for(let i=0;i<8;i++){
    const y=348+i*21,w=81-Math.abs(i-3)*11;
    both((s,x)=>rib(x(13),y+19,w,29,s));
    oval(160,y-3,16,11,H[2]);oval(163,y-6,12,7,H[3]);oval(160,y,6,4,H[0])
  }
  for(let j=0;j<4;j++)chain(150+7*j,291,51);
  jewel(160,340,14);dais();
  return ()=>{box(480,256,160,288,0);post(560,352,8,192,H);for(let j=0;j<6;j++)for(let s of [-1,1])rib(560,381+j*24,49-j,31,s)}
}


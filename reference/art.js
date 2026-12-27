function renderPost(a,s){
 const {shape,box,dot,line,clear}=a;clear();
 const cam=Math.round(Math.max(0,Math.min(1030,s.x-345))),t=s.frame;
 const paper='fff4d8',red='cc4b39',ink='243f4b',leaf='36736c',gold='f6b44a';
 for(let i=0;i<24;i++){
  const f=i/23,c=[125+119*f,198+29*f,206-14*f].map(n=>Math.floor(n).toString(16).padStart(2,'0')).join('');
  box(0,i*20,1000,21,c);
 }
 let sun=788-cam*.085;
 dot(sun,117,86,'f5deae');dot(sun,117,70,'fff0bd');
 function cloud(x,y,k,col){
  for(let [u,v,r] of [[0,0,17],[23,-9,22],[46,-3,16],[64,3,11]])dot(x+u*k,y+v*k,r*k,col);
  line(x-25*k,y+11*k,x+91*k,y+11*k,4*k,col);
 }
 for(let i=0;i<7;i++)cloud(((113+i*237-cam*.17-t*.08+1600)%1600)-100,68+i*79%148,.75+i%3*.24,'fff3d7');
 for(let j=0;j<2;j++)for(let i=-1;i<10;i++){
  let x=i*193-(cam*(.18+j*.15)%193),y=173+((i+10)*71%87)+j*81;
  shape([[x-187,480],[x-61,y+75],[x,y],[x+53,y+59],[x+204,480]],j?'78acaa':'a1c5bb');
  shape([[x,y],[x+53,y+59],[x+204,480],[x+77,480],[x+18,y+79]],j?'689da0':'8ab6b1');
  if(!j)shape([[x-27,y+33],[x,y],[x+25,y+28],[x+6,y+22],[x-3,y+28],[x-9,y+21]],'e6e7cf');
 }
 for(let k=0;k<3;k++){
  let x=230+k*453-cam*.4,y=130+(k%2)*70+Math.sin(t/52+k)*7;
  line(x-16,y+10,x-6,y+42,1,ink);line(x+16,y+10,x+6,y+42,1,ink);
  dot(x,y,25,k===1?'e09358':'d8724e');shape([[x-25,y],[x+25,y],[x+8,y+28],[x-8,y+28]],'d8724e');
  shape([[x-6,y-24],[x+4,y-24],[x+13,y-6],[x+10,y+10],[x+3,y+27],[x-4,y+27],[x-12,y+3],[x-12,y-10]],paper);
  box(x-9,y+37,18,10,'795344');box(x-11,y+35,22,4,gold);
 }
 for(let i=0;i<7;i++){
  const x=(i*223+117-cam*.48+1500)%1500-100,y=49+(i*43)%55;
  line(x-7,y-3,x,y+1,1.5,'3e666c');line(x,y+1,x+6,y-4,1.5,'3e666c');
 }
 function tree(x,y,k){
  box(x-3,y-43*k,6,43*k,'765041');
  for(let i=0;i<3;i++){let p=(19-i*3)*k,Y=y-(15+13*i)*k;shape([[x-p,Y],[x,Y-31*k],[x+p,Y]],i===1?'356c60':'438777')}
 }
 const tiles=islands(t);
 tiles.forEach(([l,r,y],i)=>{
  l-=cam;r-=cam;let w=r-l;
  if(r<0||l>1000)return;
  const high=i>6;
  if(i===3){
   const mid=(l+r)/2;
   line(mid-22,y+24,mid+22,y+24,2,ink);
   for(let m of [-1,1])for(let dy of [-6,6])line(mid+22*m,y+24,mid+15*m,y+24+dy,2,ink);
  }
  if(!high&&i!==3){
   shape([[l+2,y+10],[r-4,y+10],[r-23,y+51],[r-50,y+42],[r-72,y+84],[l+w*.38,y+63],[l+26,y+74]],'805347');
   for(let j=0;j<5;j++){let x=l+16+j*(w-32)/5;shape([[x,y+15],[x+35,y+15],[x+16,y+35+j*17%28]],j%2?'b87552':'996149')}
   for(let j=0;j<5;j++){let x=l+14+j*29;line(x,y+12,x,y+30+j*11%26,2,leaf);dot(x-3,y+29+j*11%26,4,'5f9471')}
   if(i!==1&&i!==6)tree(l+28,y,.83);
   if(i===0||i===4)tree(l+54,y,.58);
  }
  box(l,y,w,14,ink);box(l+2,y+2,w-4,7,high?gold:i===3?'e46c47':'73b078');
  if(high||i===3){
   for(let j=0;j<w-17;j+=18)line(l+6+j,y+3,l+12+j,y+8,2,'fff2c0');
   for(let j of [l+18,r-18]){box(j-8,y+14,16,7,ink);line(j-12,y+22,j+12,y+22,2,'fbe2a1')}
  }
 });
 let fx=670-cam;line(fx,364,fx,281,2.5,ink);dot(fx,280,5,gold);
 shape([[fx,285],[fx+53,291],[fx+40,302],[fx+53,315],[fx,312]],s.flag?leaf:red);
 box(fx+10,298,17,4,paper);box(fx+16,292,4,16,paper);
 function envelope(x,y){
  box(x-19,y-13,38,26,ink);box(x-17,y-11,34,22,paper);
  line(x-16,y-10,x,y+2,1.5,red);line(x,y+2,x+16,y-10,1.5,red);dot(x,y+2,4,red);
 }
 if(!s.mail)envelope(398-cam,310+Math.sin(t/9)*3);
 for(let i=0;i<2;i++)if(!s.seals[i]){
  const x=[532,1144][i]-cam,y=[197,176][i]+Math.sin(t/12)*3;
  dot(x,y,17,'955432');dot(x,y-2,16,gold);dot(x,y-2,12,'ffdf80');
  shape(Array.from({length:10},(_,j)=>{const ang=j*Math.PI/5-Math.PI/2,r=j%2?4:10;return [x+r*Math.cos(ang),y-2+r*Math.sin(ang)]}),'aa5229');
 }
 let ex=1904-cam;
 box(ex-62,252,124,108,'f7d99c');box(ex-56,257,112,103,'eeb67f');
 shape([[ex-83,258],[ex-56,210],[ex+56,210],[ex+83,258]],red);box(ex-83,254,166,9,'953e34');
 box(ex-28,291,56,69,ink);if(!s.opens){box(ex-23,295,46,65,red);dot(ex+13,327,4,gold)}
 envelope(ex,263);
 for(let x of [ex-46,ex+46]){box(x-9,285,18,29,ink);box(x-6,288,12,21,paper)}
 for(let i=0;i<9;i++)cloud(i*171-75-cam*.1,473+(i%2)*9,1.65,'e9ead4');
 const x=s.x-cam,y=s.y,m=s.face,sy=s.floor<0?-3:Math.round(Math.sin(t*.42)*(s.vx?2:0));
 if(s.floor>=0)line(x-13,y-1,x+13,y-1,2,'644d44');
 for(let side of [-1,1]){let leg=side*(s.floor<0?8:s.vx?Math.round(6*Math.sin(t*.4)):0);line(x+side*5,y-13,x+side*6+leg,y-3,4,ink)}
 const Y=y+sy;
 shape([[x-9*m,Y-29],[x-36*m,Y-32+sy],[x-29*m,Y-25],[x-39*m,Y-21+sy],[x-9*m,Y-22]],red);
 box(x-13,Y-29,26,20,ink);box(x-10,Y-27,20,15,'367987');box(x-18*m-6,Y-24,12,16,'ad6936');box(x-18*m-7,Y-24,14,5,gold);
 dot(x,Y-38,16,ink);dot(x,Y-38,14,'fff1cf');
 for(let j of [-1,1]){let u=x+j*11;shape([[u-6,Y-44],[u+j*5,Y-59],[u+8,Y-44]],ink)}
 for(let j of [-1,1])dot(x+4*m+j*6,Y-38,2.2,ink);
 dot(x+5*m,Y-33,2,'bc5b45');line(x-15,Y-27,x+14,Y-27,3.5,red);
 box(x-15,Y-54,30,9,'21576a');box(x-14,Y-48,33,4,ink);dot(x+3*m,Y-51,3,gold);
}

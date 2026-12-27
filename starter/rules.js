// 起始场景：走动、起跳和起点着陆。地图机制、挑战和计分由解题者实现。
function courier(){
 const s={route:0,lesson:true,phase:'ready',frame:0,lives:3,jumps:0,flag:false,mail:false,seals:[false,false],opens:0,falls:0,tip:'',error:'',flash:0,best:[null,null],x:80,y:374,vx:0,vy:0,floor:0,face:1,grace:0};
 function tick(dir,jump){
  if(s.phase==='ready'&&(dir||jump))s.phase='play';
  if(s.phase!=='play')return;
  s.frame++;s.x=Math.max(14,Math.min(246,s.x+dir*4));s.vx=dir*4;if(dir)s.face=dir;
  if(jump&&!s.vy){s.vy=-12;s.jumps++}
  s.vy+=.5;s.y+=s.vy;
  if(s.y>=374){s.y=374;s.vy=0}
 }
 return {tick,command(a){if(a==='restart')Object.assign(s,courier().view())},view:()=>structuredClone(s),crosses:()=>false};
}

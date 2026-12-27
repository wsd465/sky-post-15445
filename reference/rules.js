'use strict';
const crosses=(a,b,y)=>a<=y&&b>=y&&b>a;
function courier(){
 let s,best=[null,null];
 function spawn(){
  Object.assign(s,{x:s.flag?680:80,y:s.flag?364:374,vx:0,vy:0,floor:s.flag?2:0,grace:6,face:1});
 }
 function reset(route=0,lesson=false){
  s={route,lesson,phase:'ready',frame:0,lives:3,jumps:0,flag:false,mail:false,seals:[false,false],opens:0,falls:0,tip:'',error:'',flash:0};
  spawn();
 }
 reset(0,true);
 function warn(msg){s.tip=msg;s.flash=105;if(s.lesson&&!s.error)s.error=msg}
 function command(cmd){
  if(cmd==='pause'){
   if(s.phase==='play')s.phase='paused';else if(s.phase==='paused')s.phase='play';
  }else if(cmd==='restart')reset(s.route);
  else if(cmd==='lesson')reset(0,true);
  else if(cmd==='calm'||cmd==='rush'){
   if(s.phase==='play'||s.phase==='paused')return;
   reset(Number(cmd==='rush'));
  }
 }
 function tick(dir,jump){
  if(s.phase==='ready'&&(dir||jump))s.phase='play';
  if(s.phase!=='play')return;
  let prev=s.frame++;if(s.flash>0)s.flash--;
  if(s.floor===3)s.x+=islands(s.frame)[3][0]-islands(prev)[3][0];
  s.vx=4*dir;if(dir)s.face=dir;
  if(jump){
   if(s.floor!==-1||s.grace>0){
    s.vy=-12;s.grace=0;s.floor=-1;s.jumps++;
   }else warn('空中不能再跳，请先落地');
  }
  s.x=Math.min(1990,Math.max(14,s.x+s.vx));
  const from=s.y;s.vy=Math.min(15,s.vy+.5);s.y+=s.vy;
  const old=s.floor;s.floor=-1;
  const tiles=islands(s.frame);
  for(let i=0;i<tiles.length;i++){
   const [l,r,y]=tiles[i];
   if(s.x>=l&&s.x<=r&&crosses(from,s.y,y)){s.floor=i;s.y=y;s.vy=0;break}
  }
  if(s.floor!==-1)s.grace=6;
  else if(old===-1)s.grace=Math.max(0,s.grace-1);
  if(s.floor===1&&Math.abs(s.x-398)<=17)s.mail=true;
  if(s.floor===2&&s.x>=648)s.flag=true;
  if(s.floor===7&&Math.abs(s.x-532)<=22)s.seals[0]=true;
  if(s.floor===8&&Math.abs(s.x-1144)<=22)s.seals[1]=true;
  if(s.floor===6&&s.x>=1904){
   if(!s.mail||s.route&&!s.seals.every(Boolean)){
    s.x=1904;warn(!s.mail?'邮袋是空的，请返回信封处':'快线需集齐两枚高台邮戳');
   }else{
    s.opens++;s.phase='won';
    if(!s.lesson)best[s.route]=Math.min(best[s.route]??Infinity,s.frame);
   }
  }
  if(s.y>530){
   s.lives--;s.falls++;
   if(s.lives===0)s.phase='lost';
   else {spawn();warn('掉落扣一颗心，已返回'+(s.flag?'旗点':'起点'))}
  }
 }
 return {tick,command,view:()=>structuredClone({...s,best}),crosses};
}
if(typeof module!=='undefined')module.exports={courier,crosses};

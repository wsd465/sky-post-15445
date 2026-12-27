'use strict';
const $=id=>document.getElementById(id),game=courier(),keys=new Set();
let audio=null,on=false,clock=0,taps=0,dirty=true,canvas,ready=false;
const manual=new URLSearchParams(location.search).has('test');
function ding(freq){
 if(!on||!audio)return;
 const t=audio.currentTime,g=audio.createGain(),o=audio.createOscillator();
 o.type='triangle';o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(freq*1.6,t+.13);
 g.gain.setValueAtTime(.1,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g).connect(audio.destination);o.start(t);o.stop(t+.18);
}
function send(cmd){game.command(cmd);keys.clear();taps=0;clock=0;dirty=true}
function down(e){
 if(!['ArrowLeft','ArrowRight','Space','KeyP','KeyR'].includes(e.code))return;
 e.preventDefault();if(e.repeat||keys.has(e.code))return;
 if(e.code==='KeyP')return send('pause');
 if(e.code==='KeyR')return send('restart');
 if(game.view().phase==='paused')return;
 keys.add(e.code);if(e.code==='Space')taps++;
}
function up(e){keys.delete(e.code)}
function blur(){keys.clear();taps=0;if(!manual&&game.view().phase==='play')send('pause')}
function click(e){
 if(e.target.dataset.c)send(e.target.dataset.c);
 if(e.target.id==='audio'){on=!on;if(on){audio??=new AudioContext();audio.resume();ding(400)}$('audio').textContent='声音 '+(on?'开':'关')}
}
function paint(){
 const s=game.view(),f=n=>(n/60).toFixed(2)+' s';
 renderPost(canvas,s);
 $('time').textContent=f(s.frame);$('life').textContent='♥'.repeat(s.lives)+'♡'.repeat(3-s.lives);
 $('parcel').textContent=s.mail?'✉　信件已收':'✉　待取信';
 $('stamps').textContent='邮戳　'+s.seals.filter(Boolean).length+' / 2';
 $('progress').style.width=100*Math.min(1,Math.max(0,(s.x-80)/1824))+'%';
 $('pause').textContent=s.phase==='paused'?'继续 P':'暂停 P';
 $('task').textContent=s.lesson?'练习投递':s.route?'快线　/　信件 + 两枚邮戳':'普通线　/　取信送达';
 $('message').textContent=s.lesson?(s.error||(!s.jumps?'按 → 移动，到岛边按空格':'观察落点，空中也能左右修正。试着送达邮局。')):s.phase==='ready'?'移动或起跳开始计时':s.flag?'金旗已点亮 · 掉落后从旗点出发':'触碰金旗所在平台的旗杆区域即可存档';
 $('toast').textContent=s.flash?s.tip:'';
 $('best').textContent=['普通','快线'].map((v,i)=>v+'最佳　'+(s.best[i]?f(s.best[i]):'—')).join('　　 ');
 for(const b of document.querySelectorAll('nav button')){
  b.classList.toggle('on',b.dataset.c===(s.lesson?'lesson':s.route?'rush':'calm'));
  b.disabled=['calm','rush'].includes(b.dataset.c)&&['play','paused'].includes(s.phase);
 }
 let text=({won:'信件已送达　'+f(s.frame)+'\n'+(s.lesson?'练习完成 · 选择正式线路':'投递成功 · R 再来一次'),lost:'投递中断\n心已用完 · R 重新出发',paused:'行程暂停\nP 继续'})[s.phase];
 $('banner').hidden=!text;$('banner').textContent=text||'';dirty=false;
}
function advance(dir,jump){
 const a=game.view();game.tick(dir,jump);const b=game.view();
 if(b.frame!==a.frame){dirty=true;if(b.jumps>a.jumps)ding(330);if(b.mail!==a.mail||b.opens>a.opens||b.flag!==a.flag||b.seals.join()!=a.seals.join())ding(760);if(b.falls>a.falls)ding(96)}
}
cc.game.onStart=()=>{
 const Stage=cc.Scene.extend({
  onEnter(){this._super();const node=new cc.DrawNode();this.addChild(node);canvas=brush(node,480);
   document.addEventListener('keydown',down);document.addEventListener('keyup',up);window.addEventListener('blur',blur);document.addEventListener('click',click);this.scheduleUpdate();dirty=true},
  onExit(){document.removeEventListener('keydown',down);document.removeEventListener('keyup',up);window.removeEventListener('blur',blur);document.removeEventListener('click',click);this.unscheduleUpdate();this._super()},
  update(dt){
   if(!manual){
    clock+=Math.min(dt,.12);
    while(clock>=1/60){clock-=1/60;advance(Number(keys.has('ArrowRight'))-Number(keys.has('ArrowLeft')),taps>0);if(taps)taps--}
   }
   if(dirty)paint();ready=true;
  }
 });
 cc.director.runScene(new Stage());
 window.post={view:game.view,ready:()=>ready};
 if(manual)Object.assign(post,{send,probe:game.crosses,step(d,j){advance(d,j);return game.view()},paint});
};cc.game.run();

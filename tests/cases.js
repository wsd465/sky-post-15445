// Inputs are fixed by frame number. The verdicts do not call the collision solver.
function exercise(g,check,record,bad){
 const command=g.send,read=g.view,step=(d=1,j=false)=>g.step(d,j);
 const run=(n,jumps=[],d=1)=>{let q;for(let i=1;i<=n;i++)q=step(d,jumps.includes(i));return q};
 const calm=[32,97,169,238,304,381],rush=[32,81,169,231,305,382],empty=[22,70,169,238,304,381];
 record.routes={calm,rush,empty,loss:[32,97]};
 command('calm');record.skip=read();command('lesson');step(1,true);step(1,true);
 record.mistake=read();check('R4.first',!!read().error,true);
 command('restart');record.after=read();check('R4.reset',record.after,record.skip);
 check('R2.down',g.probe(94,106,100),!bad);
 check('R2.up',g.probe(106,94,100),false);
 check('R2.equal',g.probe(100,100,100),false);
 check('R2.edge',g.probe(94,100,100),true);
 command('calm');run(43);record.grace=[read(),step(1,true),step(1,true)];
 check('R6.grace',record.grace.map(x=>[x.grace,x.jumps]),[[6,0],[0,1],[0,1]]);
 command('restart');run(48);step(1,true);check('R6.lastGrace',read().jumps,1);
 command('restart');run(49);step(1,true);check('R6.expired',read().jumps,0);
 command('restart');run(12);command('pause');const frozen=read();run(21,[1,2]);
 check('R5.pause',[frozen.phase,JSON.stringify(frozen)===JSON.stringify(read())],['paused',true]);
 command('pause');step(0,true);check('R5.resume',[read().frame,read().jumps],[13,1]);
 command('restart');run(205,[32,97]);record.respawn=[read(),step(),step(0)];
 check('R6.spawn',record.respawn.map(v=>[v.flag,v.lives,v.vx,v.vy]),[[true,3,4,12.5],[true,2,0,0],[true,2,0,0]]);
 run(112);record.lost=read();check('R5.lost',[read().phase,read().lives,read().falls],['lost',0,3]);
 step(1,true);check('R5.freezeLost',read(),record.lost);
 command('restart');const base=read();step();command('restart');check('R5.restart',read(),base);
 record.empty=run(465,empty);check('R1.empty',[read().mail,read().opens,read().x],[false,0,1904]);
 command('restart');command('rush');run(460,calm);check('R3.missing',[read().mail,read().opens,read().phase],[true,0,'play']);
 command('restart');command('calm');record.calm=run(460,calm);
 check('R1.delivery',[read().phase,read().opens,read().mail,read().frame],['won',1,true,453]);
 check('R3.isolated',read().best,[453,null]);run(45,[4]);check('R5.freezeWin',read(),record.calm);
 command('rush');let upward=null,land=null;
 for(let i=1;i<=123;i++){
  let a=read(),b=step(1,i===32||i===89);
  if(b.x>=475&&b.x<=579&&a.y>229&&b.y<=229)upward=[a.y,b.y,b.floor,b.x];
  if(i===123)land=[b.y,b.floor,b.vy];
 }
 command('restart');
 for(let i=1;i<=460;i++){
  step(1,rush.includes(i));
 }
 record.rush=read();record.upward=upward;
 check('R1.crossing',[upward?.[2],land],[-1,[229,7,0]]);
 check('R3.rush',[read().seals,read().phase,read().best],[[true,true],'won',[453,454]]);
 command('lesson');run(460,calm);check('R4.practice',read().best,[453,454]);
 command('restart');run(8);command('rush');check('R3.lock',read().route,0);
}

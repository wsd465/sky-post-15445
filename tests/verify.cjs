const fs=require('node:fs'),cp=require('node:child_process'),assert=require('node:assert/strict'),path=require('node:path'),{chromium}=require('playwright');
const music=false,base='http://127.0.0.1:8173/',root=path.resolve(__dirname,'..'),dest=process.env.PROOF_DIR||fs.mkdtempSync(path.join(require('os').tmpdir(),'stage-'));
fs.mkdirSync(dest,{recursive:true});
const put=(name,v)=>fs.writeFileSync(path.join(dest,name+'.json'),JSON.stringify(v,null,2));
const srv=cp.spawn('python',['-m','http.server','8173','--bind','127.0.0.1','--directory',root],{stdio:'ignore'});
(async()=>{let b;try{
 b=await chromium.launch({channel:'chrome',args:['--disable-background-timer-throttling','--disable-renderer-backgrounding']});
 console.log(process.platform,require('os').release(),process.arch,'| Node',process.version,'| Playwright',require('playwright/package.json').version,'| Chrome',b.version(),'|',cp.execFileSync('python',['-V'],{encoding:'utf8'}).trim());
 const ctx=await b.newContext({viewport:{width:1280,height:860},deviceScaleFactor:1}),errors=[];
 await ctx.route('**/*',r=>r.request().url().startsWith(base)?r.continue():(errors.push(r.request().url()),r.abort()));
 const p=await ctx.newPage();p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 p.on('response',r=>{if(!r.ok()&&r.status()!==304)errors.push(r.status()+' '+r.url())});
 p.on('requestfailed',r=>errors.push(r.failure().errorText+' '+r.url()));
 await p.goto(base+'tests/');
 for(const [name,target,bad] of [['reference','reference',false],['negative','reference',true],['starter','starter',false]]){
  const r=await p.evaluate(([t,v])=>run(t,v),[target,bad]);
  const fails=r.checks.filter(x=>!x.ok).map(x=>x.id);
  console.log(name,r.checks.length,'checks | failed',fails.length,'| first',fails[0]||'none');
  put(name,r);
  if(name==='reference'){
   if(fails.length)console.log(r.checks.filter(x=>!x.ok).map(x=>[x.id,JSON.stringify(x.actual).slice(0,125)]));
   assert.deepEqual(fails,[]);put('boundary',music?r.record.tail:{grace:r.record.grace,respawn:r.record.respawn});
  }else if(bad)assert.deepEqual(fails,[music?'R2.-60':'R2.down']);
  else assert(fails.length>=8&&fails.some(s=>s.startsWith('R1.')));
 }
 async function open(t){await p.goto(base+t+'/');await p.waitForFunction(()=>window.orbit?.ready()||window.post?.ready())}
 const shot=async n=>{await p.waitForTimeout(85);await p.screenshot({path:path.join(dest,n+'.png')})};
 await open('starter');await shot('starter');
 await open('reference');console.log(await p.evaluate(()=>cc.ENGINE_VERSION));
 await shot('intro');
 if(music){
  await p.click('#lesson');await p.waitForFunction(()=>orbit.view().phase==='playing');
  await p.keyboard.press('k');await p.waitForFunction(()=>orbit.view().firstError);await shot('mistake');
  await p.click('#start');await p.waitForFunction(()=>orbit.view().mode==='正式');await shot('start');
  await p.waitForFunction(()=>orbit.clock()>=1580);await p.keyboard.press('d');
  await p.waitForFunction(()=>orbit.clock()>=2825);await p.keyboard.down('j');
  await p.waitForFunction(()=>orbit.view().notes[2].state==='hold',undefined,{timeout:1500});
  await p.keyboard.press('p');await p.waitForFunction(()=>orbit.view().phase==='paused');
  const frozen=await p.evaluate(()=>orbit.view().time);await shot('paused');await p.waitForTimeout(290);
  assert.equal(await p.evaluate(()=>orbit.view().time),frozen);
  await p.keyboard.press('p');await p.waitForFunction(()=>orbit.view().tails===1,undefined,{timeout:2300});await p.keyboard.up('j');
  const state=await p.evaluate(()=>({s:orbit.view(),audio:sound.context().state}));
  assert.equal(state.audio,'running');assert.equal(state.s.hit,2);assert.equal(state.s.tails,1);await shot('tail');
  console.log('Live Web Audio: running | D tap + J hold through pause | hits 2, tails 1');
 }else{
  await p.keyboard.press('Space');await p.waitForFunction(()=>post.view().jumps===1);await p.keyboard.press('Space');
  await p.waitForFunction(()=>post.view().error);await shot('mistake');await p.keyboard.press('r');
  await p.waitForFunction(()=>!post.view().lesson);await shot('start');
  await p.keyboard.down('ArrowRight');await p.waitForFunction(()=>post.view().x>=180);await p.keyboard.press('Space');
  await p.waitForFunction(()=>post.view().mail,undefined,{timeout:2400});await p.keyboard.up('ArrowRight');await shot('pickup');
  await p.keyboard.press('p');await p.waitForFunction(()=>post.view().phase==='paused');const a=await p.evaluate(()=>post.view());
  await shot('paused');await p.waitForTimeout(180);assert.deepEqual(await p.evaluate(()=>post.view()),a);
  await p.keyboard.press('p');await p.waitForFunction(n=>post.view().frame>n,a.frame);
  console.log('Live keyboard: jump, collect, pause, resume | mail 1');
 }
 assert.deepEqual(errors,[]);console.log('External requests 0 | browser errors 0 | PASS');
}finally{if(b)await b.close();srv.kill()}})().catch(e=>{console.error(e);process.exitCode=1});

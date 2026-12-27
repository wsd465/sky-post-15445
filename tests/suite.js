const $=id=>document.getElementById(id);
let report;
$('run').onclick=()=>run($('target').value,$('bad').checked);
$('save').onclick=()=>{
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json'}));
 a.download='post-'+report.target+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
async function run(target='reference',bad=false){
 const f=document.querySelector('iframe');$('run').disabled=true;$('save').disabled=true;$('out').textContent='正在加载本地 Cocos 场景…';
 try{
  await new Promise(r=>{f.onload=r;f.src='../'+target+'/?test'});
  const w=f.contentWindow;
  for(let j=0;j<300&&!w.post?.ready();j++)await new Promise(r=>setTimeout(r,40));
  const g=w.post;if(!g?.ready())throw Error('场景启动超时');
  const checks=[],record={};
  function check(id,actual,expected){const ok=JSON.stringify(actual)===JSON.stringify(expected);checks.push({id,actual,expected,ok})}
  check('engine',w.cc.director.getRunningScene() instanceof w.cc.Scene,true);
  exercise(g,check,record,bad);g.paint();
  const compact=v=>JSON.stringify(v).slice(0,78);
  $('out').textContent=checks.filter(x=>x.ok).length+' / '+checks.length+' 通过\n'+checks.map(x=>(x.ok?'✓ ':'× ')+x.id+'　实测 '+compact(x.actual)+'　目标 '+compact(x.expected)).join('\n');
  report={target,bad,checks,record};$('save').disabled=false;return report;
 }catch(e){$('out').textContent=String(e);throw e}finally{$('run').disabled=false}
}

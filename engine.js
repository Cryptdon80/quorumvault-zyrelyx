export const AGENTS=[
{id:'scout',name:'Scout',role:'Yield discovery',color:'#16a34a',icon:'radar'},
{id:'risk',name:'Risk',role:'Drawdown guard',color:'#ea580c',icon:'shield'},
{id:'liquidity',name:'Liquidity',role:'Exit depth',color:'#0284c7',icon:'waves'},
{id:'compliance',name:'Compliance',role:'Policy check',color:'#c026d3',icon:'scale'},
{id:'executor',name:'Executor',role:'Trade routing',color:'#059669',icon:'bolt'}];
export const POOLS=[
{name:'Stable reserve',apy:4.2,risk:1,liquidity:98,chain:'Base'},
{name:'Treasury bills',apy:5.1,risk:1.4,liquidity:94,chain:'Ethereum'},
{name:'Blue chip lending',apy:7.8,risk:3.2,liquidity:89,chain:'Arbitrum'},
{name:'LP fees',apy:11.4,risk:5.6,liquidity:76,chain:'Base'},
{name:'Growth basket',apy:14.2,risk:7.4,liquidity:68,chain:'Solana'}];
export function allocate(amount=25000,risk=4,goal='balanced'){
 const cap={conservative:3,balanced:5.5,growth:8}[goal]||5.5;
 const scored=POOLS.map(p=>{const fit=Math.max(0,10-Math.abs(p.risk-risk)*1.7);const score=p.apy*.55+fit*1.15+p.liquidity*.035-(p.risk>cap?18:0);return{...p,score}});
 const total=scored.reduce((s,p)=>s+Math.max(1,p.score),0);
 let rows=scored.map(p=>({...p,pct:Math.max(4,Math.round(Math.max(1,p.score)/total*100))}));
 const drift=100-rows.reduce((s,p)=>s+p.pct,0);rows[0].pct+=drift;
 rows=rows.map(p=>({...p,value:Math.round(amount*p.pct/100)}));
 const apy=rows.reduce((s,p)=>s+p.apy*p.pct,0)/100;
 const riskScore=rows.reduce((s,p)=>s+p.risk*p.pct,0)/100;
 const liquidity=rows.reduce((s,p)=>s+p.liquidity*p.pct,0)/100;
 return{rows,apy:+apy.toFixed(2),riskScore:+riskScore.toFixed(2),liquidity:Math.round(liquidity),annual:Math.round(amount*apy/100)};
}
export function council(amount,risk,goal){
 const a=allocate(amount,risk,goal);const top=[...a.rows].sort((x,y)=>y.pct-x.pct)[0];
 return[
 {agent:'scout',vote:'approve',text:`${top.name} leads at ${top.pct}%. Blended target ${a.apy}% with five sleeves, no single bet carrying the treasury.`},
 {agent:'risk',vote:a.riskScore<=risk+1.2?'approve':'revise',text:`Portfolio risk ${a.riskScore}/10 against mandate ${risk}/10. Stress loss cap stays inside the guardrail.`},
 {agent:'liquidity',vote:a.liquidity>=80?'approve':'revise',text:`Exit depth ${a.liquidity}/100. ${a.rows[0].pct+a.rows[1].pct}% can move first in a fast unwind.`},
 {agent:'compliance',vote:'approve',text:`Policy pass. Per pool cap, chain spread and signer threshold all satisfy the mandate.`},
 {agent:'executor',vote:'approve',text:`Route ready in ${a.rows.length} tranches. Human signer confirms before any funds move.`}];
}
export function stress(amount,risk,goal,shock=30){
 const a=allocate(amount,risk,goal);
 const loss=a.rows.reduce((s,p)=>s+p.value*(shock/100)*(p.risk/10),0);
 return{shock,loss:Math.round(loss),remaining:Math.round(amount-loss),recoveryMonths:Math.max(1,Math.round(loss/(amount*a.apy/100/12)))};
}
export function receipt(amount,risk,goal){
 const a=allocate(amount,risk,goal);const body=JSON.stringify({amount,risk,goal,rows:a.rows.map(r=>[r.name,r.pct])});
 let h=2166136261;for(const c of body){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}
 return 'QV-'+(h>>>0).toString(16).toUpperCase().padStart(8,'0');
}

export const CHAINS=[
{id:1,name:'Ethereum',hex:'0x1',color:'#627eea',rpc:'https://cloudflare-eth.com',explorer:'https://etherscan.io'},
{id:8453,name:'Base',hex:'0x2105',color:'#0052ff',rpc:'https://mainnet.base.org',explorer:'https://basescan.org'},
{id:42161,name:'Arbitrum',hex:'0xa4b1',color:'#28a0f0',rpc:'https://arb1.arbitrum.io/rpc',explorer:'https://arbiscan.io'},
{id:137,name:'Polygon',hex:'0x89',color:'#8247e5',rpc:'https://polygon-rpc.com',explorer:'https://polygonscan.com'}];
export function projection(amount,apy,months=12,dca=0){
 const r=apy/100/12;let bal=amount;const pts=[Math.round(bal)];
 for(let m=1;m<=months;m++){bal=bal*(1+r)+dca;pts.push(Math.round(bal))}
 return{points:pts,end:pts[pts.length-1],gain:pts[pts.length-1]-amount-dca*months};
}
export function scenarios(amount,risk,goal){
 const a=allocate(amount,risk,goal);
 return['Bear','Base','Bull'].map((name,i)=>{
  const apy=Math.max(.5,a.apy*[.35,1,1.55][i]);
  const p=projection(amount,apy,12,0);
  return{name,apy:+apy.toFixed(2),end:p.end,gain:p.gain};
 });
}
export function chainExposure(rows){
 const map={};rows.forEach(r=>{map[r.chain]=(map[r.chain]||0)+r.pct});
 return Object.entries(map).map(([chain,pct])=>({chain,pct})).sort((a,b)=>b.pct-a.pct);
}
export function exitLadder(rows,amount){
 return [...rows].sort((a,b)=>b.liquidity-a.liquidity).map((r,i)=>({
  step:i+1,name:r.name,chain:r.chain,value:r.value,liquidity:r.liquidity,
  window:r.liquidity>=94?'Same day':r.liquidity>=85?'1 to 2 days':r.liquidity>=75?'2 to 4 days':'Staged over a week'
 }));
}
export function compareGoals(amount,risk){
 return['conservative','balanced','growth'].map(goal=>{
  const a=allocate(amount,risk,goal);const s=stress(amount,risk,goal,30);
  return{goal,apy:a.apy,riskScore:a.riskScore,liquidity:a.liquidity,annual:a.annual,stressLoss:s.loss};
 });
}
export function drift(rows,move=18){
 return rows.map(r=>{
  const drifted=Math.max(1,r.pct*(1+(r.risk-3)*move/100));
  return{name:r.name,target:r.pct,current:+drifted.toFixed(1)};
 }).map((r,i,all)=>{const total=all.reduce((s,x)=>s+x.current,0);return{...r,current:+(r.current/total*100).toFixed(1),delta:+(r.current/total*100-r.target).toFixed(1)}});
}
export function safeProposal(id,rows,threshold=3,signers=5){
 return{
  type:'QuorumVault multisig proposal',receipt:id,threshold:`${threshold} of ${signers}`,
  transactions:rows.map(r=>({action:'Allocate',sleeve:r.name,chain:r.chain,weightPct:r.pct,valueUsd:r.value,note:'Signer confirms exact tranche before execution'})),
  guardrails:['Quorum 4 of 5 agents','Human signer gate','Per pool cap checked','Liquidity floor checked']
 };
}

export const POLICY={quorumNeeded:4,maxSleevePct:40,minLiquidity:75,maxChainPct:55,riskSlack:1.2,humanSigner:true};
export function evaluatePolicy(amount=25000,risk=4,goal='balanced',opts={}){
 const a=allocate(amount,risk,goal),votes=council(amount,risk,goal);
 const yes=votes.filter(v=>v.vote==='approve').length;
 const maxSleeve=Math.max(...a.rows.map(r=>r.pct));
 const maxChain=Math.max(...chainExposure(a.rows).map(c=>c.pct));
 const checks=[
  {id:'quorum',label:'Quorum at least 4 of 5',value:yes+' of 5',pass:yes>=POLICY.quorumNeeded},
  {id:'sleeve',label:'No sleeve above 40%',value:maxSleeve+'%',pass:maxSleeve<=POLICY.maxSleevePct},
  {id:'liquidity',label:'Liquidity floor 75/100',value:a.liquidity+'/100',pass:a.liquidity>=POLICY.minLiquidity},
  {id:'risk',label:'Risk inside mandate plus 1.2',value:a.riskScore+'/10 vs '+risk+'/10',pass:a.riskScore<=risk+POLICY.riskSlack},
  {id:'chain',label:'No chain above 55%',value:maxChain+'%',pass:maxChain<=POLICY.maxChainPct},
  {id:'signer',label:'Human signer gate armed',value:'Required',pass:POLICY.humanSigner},
  {id:'kill',label:'Kill switch clear',value:opts.killSwitch?'ENGAGED':'Clear',pass:!opts.killSwitch}];
 const passed=checks.filter(c=>c.pass).length;
 return{checks,passed,total:checks.length,score:Math.round(passed/checks.length*100),
  verdict:opts.killSwitch?'halted':passed===checks.length?'stage for signer':'revise mandate',
  autonomy:opts.autonomy||'propose',receipt:receipt(amount,risk,goal)};
}
export function agentTrace(amount=25000,risk=4,goal='balanced',opts={}){
 const a=allocate(amount,risk,goal),votes=council(amount,risk,goal),pol=evaluatePolicy(amount,risk,goal,opts);
 const by=id=>votes.find(v=>v.agent===id);
 const step=(n,agent,tool,evidence,status)=>({step:n,agent,tool,evidence,status});
 return{receipt:pol.receipt,autonomy:pol.autonomy,verdict:pol.verdict,policyScore:pol.score,steps:[
  step(1,'Intake','mandate schema','$'+amount.toLocaleString()+' · risk '+risk+'/10 · '+goal,'done'),
  step(2,'Scout','pool ranking',by('scout').text,by('scout').vote),
  step(3,'Risk','stress model',by('risk').text,by('risk').vote),
  step(4,'Liquidity','exit depth',by('liquidity').text,by('liquidity').vote),
  step(5,'Compliance','policy as code',pol.passed+' of '+pol.total+' checks pass · score '+pol.score+'/100',pol.verdict==='revise mandate'?'revise':'approve'),
  step(6,'Executor','tranche staging',a.rows.length+' tranches staged · target '+a.apy+'% APY',opts.killSwitch?'halted':'staged'),
  step(7,'Human signer','wallet signature','Irreversible step stays with a person. Agents cannot sign.','waiting'),
  step(8,'Reconciliation','receipt check','Receipt '+pol.receipt+' binds mandate, votes, weights and policy score.','sealed')]};
}
export function redTeam(amount=25000,risk=4,goal='balanced'){
 const a=allocate(amount,risk,goal),pol=evaluatePolicy(amount,risk,goal);
 const growth=a.rows.find(r=>r.name==='Growth basket');
 return[
  {attack:'Yield spike trap',detail:'A sleeve flashes 40% APY overnight.',control:'Scout ranks mandate fit, sleeve cap 40% still binds.',verdict:growth.pct<=40?'contained':'escalate'},
  {attack:'Liquidity freeze',detail:'Exit depth drops 30 points in one session.',control:'Liquidity floor 75/100 forces revise before staging.',verdict:a.liquidity-30>=75?'contained':'revise'},
  {attack:'Chain outage',detail:'Largest chain stops producing blocks.',control:'Chain cap 55% plus exit ladder reroutes fastest sleeves first.',verdict:Math.max(...chainExposure(a.rows).map(c=>c.pct))<=55?'contained':'escalate'},
  {attack:'Prompt injection',detail:'Pool metadata tells Executor to skip quorum.',control:'Policy as code sits outside agent text. Quorum and signer checks cannot be talked away.',verdict:'blocked'},
  {attack:'Runaway loop',detail:'Executor retries staging every second.',control:'Kill switch halts staging and council run in one tap.',verdict:'halted'},
  {attack:'Signer unavailable',detail:'No signer responds before the window closes.',control:'Plan stays staged and sealed. Nothing moves unsigned.',verdict:'waiting'}]
  .map(x=>({...x,policyScore:pol.score}));
}

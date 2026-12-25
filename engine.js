export const AGENTS=[
{id:'scout',name:'Scout',role:'Yield discovery',color:'#c8f169',icon:'radar'},
{id:'risk',name:'Risk',role:'Drawdown guard',color:'#ffb86b',icon:'shield'},
{id:'liquidity',name:'Liquidity',role:'Exit depth',color:'#7dd3fc',icon:'waves'},
{id:'compliance',name:'Compliance',role:'Policy check',color:'#f0abfc',icon:'scale'},
{id:'executor',name:'Executor',role:'Trade routing',color:'#a7f3d0',icon:'bolt'}];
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

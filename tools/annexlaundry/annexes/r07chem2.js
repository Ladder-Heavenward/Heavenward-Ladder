/* 7·chem2 How Do You Name an Unknown by Yes-or-No Tests? (analysis). Techniques: gas-test, split, confirming, control, family-tree,
   one-metal, confirm. Numbers only from the page: five gases, one test each; three tubes a test; the red solid Ni(C₄H₇N₂O₂)₂ at
   289 g/mol with one nickel at 59; 578 mg of it from a 1.00 g coin, 11.8% nickel; odds 1 : 4, a pink weighs about 10
   (99 in 100 over 1 in 10), a blood-protein strip about 100. Other coins, odds and weights are said as cases.
   No link: the split, confirming and family-tree techniques choose and order tests and read yes or no; they carry no amount. */
//@nl
const W3_r07chem2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)&&v>0&&Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* gas-test: over a list of n candidates, each test saying yes to one alone, the last is named by the noes */
nl('7·chem2.gases',{cite:'the gas-test technique',mk:()=>({}),
  say:(p,x,nm)=>'an unknown is one of '+nm+' candidates on a list, and each test says yes to exactly one of them; give the most tests that can be needed to name it',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=40?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W3_r07chem2(Q(n-1),[['the last candidate is given a test of its own',n],['each test is taken to halve the list',Math.ceil(Math.log2(n))],['a test is counted for each candidate and one more to check',n+1]]); },
  ln:(x,p,r)=>qs(x)+' − 1 = '+r+', the last named by the noes'});
/* control: every test runs three tubes, the unknown, a no-tube and a yes-tube */
nl('7·chem2.tubes',{cite:'the control technique',mk:()=>({u:pick([1,1,2])}),
  say:(p,x,nm)=>(p.u===1?'one unknown is':p.u+' unknowns are')+' put to '+nm+' spot '+(/^1$/.test(String(nm))?'test':'tests')+', each run beside a tube known to say no and a tube known to say yes; give how many tubes are needed',
  f:(x,p)=>{ const n=wh(x); return n>=1&&n<=100?Q(n*(p.u+2)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r07chem2(Q(n*(p.u+2)),[['only the unknowns’ tubes are counted',n*p.u],['the yes-tube is skipped',n*(p.u+1)],['the two known tubes are counted once, not for every test',n*p.u+2]]); },
  ln:(x,p,r)=>qs(x)+' × ('+p.u+' + 2) = '+r});
/* confirm: the odds after are the odds before times the weight of each test */
nl('7·chem2.odds',{cite:'the confirm technique',mk:()=>({k:pick([10,100,4,20])}),
  say:(p,x,nm)=>'the odds that a brown spot is blood stand at '+nm+' to 1, and a test that works by a different principle from the ones before says yes, with a weight of '+p.k+'; give the odds after, to 1',
  f:(x,p)=>qpos(x)?qm(x,Q(p.k)):null,
  w:(x,p)=>{ const r=qm(x,Q(p.k)); return W3_r07chem2(r,[['the weight is added to the odds',qa(x,Q(p.k))],['the yes is read as a name, odds of the weight alone',Q(p.k)],['the weight is divided in',qd(x,Q(p.k))]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.k+' = '+r+', odds '+r+' : 1'});
/* confirm: a yes weighs its rate among the true over its rate among the others */
nl('7·chem2.weight',{cite:'the confirm technique',mk:()=>({s:pick([Q(99,100),Q(9,10),Q(1,1)])}),
  say:(p,x,nm)=>'a screening test says yes for '+(p.s.p===p.s.q?'every':qs(p.s)+' of')+' blood spots and for 1 in '+nm+' of the other brown spots near a doorstep; give the weight of a yes',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=999?qm(p.s,x):null; },
  w:(x,p)=>{ const r=qm(p.s,x); return W3_r07chem2(r,[['the false yeses are left out, as if every yes named blood',p.s],['the ratio is turned over',qi(r)],['the rate among blood spots is left out',x],['the rate among blood is divided by the count of others, not by their rate',qd(p.s,x)]]); },
  ln:(x,p,r)=>qs(p.s)+' ÷ 1/'+qs(x)+' = '+r});
/* one-metal: the nickel's milligrams over the coin's milligrams, as a percent */
nl('7·chem2.coin',{cite:'the one-metal technique',mk:()=>({m:pick([500,1000,2000,4000])}),
  say:(p,x,nm)=>'a coin of '+p.m.toLocaleString('en-US')+' milligrams is dissolved and found to hold '+nm+' milligrams of nickel; give the nickel’s share of the coin in percent',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.m))?qd(qm(x,Q(100)),Q(p.m)):null,
  w:(x,p)=>{ const r=qd(qm(x,Q(100)),Q(p.m)); return W3_r07chem2(r,[['the share is not turned into a percent',qd(x,Q(p.m))],['the share is multiplied by 1000, not 100',qd(qm(x,Q(1000)),Q(p.m))],['the coin is forgotten and the milligrams read as the percent',x]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.m+' × 100 = '+r+'%'});
sd('7·chem2.lists','7·chem2','candidates, tests, odds and milligrams',()=>pick([pick([3,4,5,6,8,10]),pick([1,2,3,4]),pick([Q(1,4),Q(1,2),Q(5,2),Q(1,3)]),pick([59,118,236])]));
//@st
const V3_r07chem2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* one-metal: millimoles of nickel to milligrams, of the red solid it is weighed as (289 mg a millimole, one nickel in each) or of the
   nickel itself (59 mg a millimole); which mass is asked rides as a case */
T('7·chem2.weigh','7·chem2','millimoles','milligrams','the one-metal technique',
  q=>{ const c=pk([['the red solid to be weighed',289,59],['the nickel itself',59,289]].filter(c=>{ const v=qm(q.v,Q(c[1])); return nice(v)&&qf(v)<=99999; })); return c?{w:c[0],M:c[1],o:c[2]}:null; },
  p=>'that is the nickel in a dissolved coin, all brought down by a gripping reagent as the red solid Ni(C₄H₇N₂O₂)₂ with one nickel in each; the solid is 289 milligrams a millimole and nickel 59: find the mass of '+p.w+', in milligrams',
  (p,x)=>qm(x,Q(p.M)),
  (p,x)=>V3_r07chem2(qm(x,Q(p.M)),[[qm(x,Q(p.o)),p.M===289?'the nickel’s own 59 is used for the whole solid':'the whole solid’s 289 is used for the nickel'],[qm(x,Q(2*p.M)),'two are counted in each solid, one for each reagent molecule'],[qd(x,Q(p.M)),'the moles are divided by the mass of a mole']]));
//@src
S('7·chem2.s_red','7·chem2','milligrams','a red solid from a coin',()=>{ const n=pk([289,578,867,1156,1445]), w=pk(WHO); return {v:Q(n),story:w+' has a coin dissolved at '+AT()+', and the nickel reagent brings down a red solid that dries to '+n.toLocaleString('en-US')+' milligrams.'}; });
S('7·chem2.s_coin','7·chem2','millimoles','nickel in a coin',()=>{ const n=pk([1,2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' has an old coin tested at '+AT()+': it holds '+n+' '+(n===1?'millimole':'millimoles')+' of nickel.'}; });

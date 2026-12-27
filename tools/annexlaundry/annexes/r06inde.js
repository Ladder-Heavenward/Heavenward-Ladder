/* 6·inde Which Improvement Projects Fit the Budget? (industrial engineering). Techniques: value-ratio, booking, budget, option,
   gate, gate-weighing. Numbers only from the page, money in thousands (the web's unit thousand dollars): B = 100 over C = 40 + 10;
   upkeep 10 moved, 90 over 40; a budget of 100 with costs 10, 40, 30, 60 and nets 20, 60, 36, 60, 20 left idle; rebuild 20 for 50
   against new 70 for 130, a step of 80 over 50; stages of 2, 10, 60, 30, 100; spent 72, to go 60, benefits 80.
   Cases in the links are made-up teaching numbers. All techniques linked. */
//@nl
const W3_r06inde=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=v0==null?null:typeof v0==='number'?Q(v0):v0; if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r06inde=v=>v&&v.p>0&&v.p<=999&&v.q<=12?v:null;
/* value-ratio: benefits over costs, both brought to today */
nl('6·inde.ratio',{cite:'the value-ratio technique',mk:()=>({c:pick([4,5,6,8,10,12,20,30,40,50,60])}),
  say:(p,x,nm)=>'a project’s benefits are worth '+nm+' thousand today and its costs '+p.c+' thousand today; give its value ratio',
  f:(x,p)=>qpos(x)?OK_r06inde(qd(x,Q(p.c))):null,
  w:(x,p)=>W3_r06inde(qd(x,Q(p.c)),[['the ratio is turned over, costs over benefits',qd(Q(p.c),x)],['the net worth is given, not the ratio',qsub(x,Q(p.c))],['benefits and costs are multiplied',qm(x,Q(p.c))],['benefits and costs are added',qa(x,Q(p.c))]]),
  ln:(x,p,r)=>'B ÷ C = '+qs(x)+' ÷ '+p.c+' = '+r});
/* booking: an upkeep moved from the costs to a cut in the benefits changes the ratio */
nl('6·inde.book',{cite:'the booking technique',mk:()=>{ const m=pick([2,4,5,10]); return {m,c:m+pick([8,10,20,30,40])}; },
  say:(p,x,nm)=>'a project’s benefits are worth '+nm+' thousand today and its costs '+p.c+' thousand, '+p.m+' of it upkeep; booked instead as a cut in the yearly saving, the upkeep comes off the benefits and out of the costs: give the new value ratio',
  f:(x,p)=>qpos(x)&&qlt(Q(p.m),x)?OK_r06inde(qd(qsub(x,Q(p.m)),Q(p.c-p.m))):null,
  w:(x,p)=>W3_r06inde(qd(qsub(x,Q(p.m)),Q(p.c-p.m)),[['the ratio is taken not to change where a cost is booked',qd(x,Q(p.c))],['the upkeep comes off the benefits but stays in the costs',qd(qsub(x,Q(p.m)),Q(p.c))],['the upkeep leaves the costs but the benefits are not cut',qd(x,Q(p.c-p.m))],['the net worth is given, the same either way',qsub(x,Q(p.c))]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.m+') ÷ ('+p.c+' − '+p.m+') = '+r});
/* option: a dearer option judged by the extra ratio of the step from the cheaper */
nl('6·inde.extra',{cite:'the option technique',mk:()=>{ const a=pick([10,15,20,30]); return {a,b:a*pick([2,3]),d:pick([10,20,25,30,40,50])}; },
  say:(p,x,nm)=>'on one machine a cheaper option costs '+p.a+' thousand and brings '+p.b+' thousand, and a dearer one costs '+(p.a+p.d)+' thousand and brings '+nm+' thousand, all brought to today; give the extra ratio of the step between them',
  f:(x,p)=>qpos(x)&&qlt(Q(p.b),x)?OK_r06inde(qd(qsub(x,Q(p.b)),Q(p.d))):null,
  w:(x,p)=>W3_r06inde(qd(qsub(x,Q(p.b)),Q(p.d)),[['the dearer option is judged by its own ratio',qd(x,Q(p.a+p.d))],['the extra benefit is put over the dearer option’s whole cost',qd(qsub(x,Q(p.b)),Q(p.a+p.d))],['the whole benefit is put over the extra cost',qd(x,Q(p.d))],['the step is turned over, extra cost over extra benefit',qd(Q(p.d),qsub(x,Q(p.b)))]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.b+') ÷ ('+(p.a+p.d)+' − '+p.a+') = '+r});
/* gate-weighing: benefits still to come over the cost to go, money spent left out */
nl('6·inde.togo',{cite:'the gate-weighing technique',mk:()=>({s:pick([12,20,40,72]),t:pick([10,20,30,40,60,80,100])}),
  say:(p,x,nm)=>'at a gate a project’s benefits still to come are worth '+nm+' thousand today; it has spent '+p.s+' thousand and needs '+p.t+' thousand more to the end: give the ratio the gate goes on',
  f:(x,p)=>qpos(x)?OK_r06inde(qd(x,Q(p.t))):null,
  w:(x,p)=>W3_r06inde(qd(x,Q(p.t)),[['the money spent is counted with the cost to go',qd(x,Q(p.s+p.t))],['only the money spent is counted',qd(x,Q(p.s))],['the ratio is turned over',qd(Q(p.t),x)],['the cost to go is taken from the benefits',qsub(x,Q(p.t))]]),
  ln:(x,p,r)=>'benefits to come ÷ cost to go = '+qs(x)+' ÷ '+p.t+' = '+r});
sd('6·inde.sums','6·inde','benefits brought to today, in thousands',()=>pick([50,60,80,90,100,120,130,150]));
//@st
const S_r06inde=(a,b)=>qa(a,qn(b)), E_r06inde=(a,b)=>a.p===b.p&&a.q===b.q;
const V3_r06inde=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||E_r06inde(v,r)||o.some(z=>E_r06inde(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* value-ratio: present worth of benefits to the net worth, costs dealt */
T('6·inde.net','6·inde','thousand dollars','thousand dollars','the value-ratio technique',
  (q,c)=>{ if(!(q.v.p>0)||!nice(q.v)) return null; const k=pk([5,10,20,30,40,50,60,100].filter(k=>k<qf(q.v))); return k?{k}:null; },
  p=>'that is the present worth of a project’s benefits, and the present worth of all its costs, bought, fitted and kept up, is '+p.k+' thousand dollars; the project pays when the benefits less the costs is above 0: find that net worth in thousand dollars',
  (p,x)=>S_r06inde(x,Q(p.k)),
  (p,x)=>V3_r06inde(S_r06inde(x,Q(p.k)),[[qd(x,Q(p.k)),'the value ratio is given, not the net worth'],[qa(x,Q(p.k)),'the costs are added to the benefits'],[S_r06inde(x,Q(2*p.k)),'the costs are taken off twice, once as bought and once as kept up'],[x,'the costs are left out']]),{par:1});
/* budget: money spent down the ranked list to the money left idle */
T('6·inde.idle','6·inde','thousand dollars','thousand dollars','the budget technique',
  (q,c)=>{ if(!(q.v.p>0)||!nice(q.v)) return null; const B=pk([50,80,100,150,200,250,500].filter(B=>B>qf(q.v)&&B<=5*qf(q.v))); return B?{B}:null; },
  p=>'that is what the projects funded down the list by net per coin cost now, out of a budget of '+p.B+' thousand dollars; money left unspent earns no net: find the money left idle in thousand dollars',
  (p,x)=>S_r06inde(Q(p.B),x),
  (p,x)=>V3_r06inde(S_r06inde(Q(p.B),x),[[qa(Q(p.B),x),'the spending is added to the budget'],[x,'the money spent is taken as the money left'],[Q(p.B),'the whole budget is taken as idle'],[qd(Q(p.B),x),'the budget is divided by the spending']]),{par:1});
/* gate: money spent so far to money spent by the next gate */
T('6·inde.stage','6·inde','thousand dollars','thousand dollars','the gate technique',
  (q,c)=>{ if(!(q.v.p>0)||!nice(q.v)||qf(q.v)>5000) return null; return {s:pk([2,10,30,60,100])}; },
  p=>'that is what a development has spent by one gate, and the next stage, whose money a go at that gate promises, costs '+p.s+' thousand dollars: find what has been spent by the gate after it, in thousand dollars',
  (p,x)=>qa(x,Q(p.s)),
  (p,x)=>V3_r06inde(qa(x,Q(p.s)),[[Q(p.s),'only the next stage is counted'],[S_r06inde(x,Q(p.s)),'the next stage is taken off what is spent'],[qm(x,Q(2)),'each stage is taken to cost as much as all before it'],[qa(x,Q(2*p.s)),'the next stage is counted twice, once as promised and once as spent']]),{par:1});
//@src
S('6·inde.s_drive','6·inde','thousand dollars','savings brought to today',()=>{ const n=pk([60,80,90,100,120,130]), w=pk(WHO); return {v:Q(n),story:w+' is told by a plant’s finance office at '+AT()+' that a project’s savings over ten years are worth '+n+' thousand dollars today.'}; });

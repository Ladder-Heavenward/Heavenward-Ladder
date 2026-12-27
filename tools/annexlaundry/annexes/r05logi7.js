/* 5·logi7 How Do You Test a Plan Before It Starts? (logistics, rung 5: fractions and powers allowed). Techniques: risk-table,
   record, discovery, failed-plan, breaking-team, third-rule. Numbers only from the page: rain 3/10 and 6,000 (risk price 1,800),
   main act 1/50 and 40,000, sound 1/20 and 10,000, car park 1/2 and 600, a tent at 1,500; nine refits of 5, 6, 6, 7, 8, 8, 9, 12
   and 20 weeks, mean 9, median 8, planned at 4; profit 20,000 a year at a tenth of sales, 5 a customer, 300 days, 134 a day;
   27 days, a third kept at each level, 27 · (2/3)³ = 8. The page names no currency: its money is carried as dollars.
   Other chances, shares and spends are stated cases.
   No link: the failed-plan and breaking-team techniques gather and fix reasons and breaks, which are listed, not counted. */
//@nl
const W_r05logi7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* record: the mean of a lopsided record, eight refits of 5, 6, 6, 7, 8, 8, 9 and 12 weeks and one far one, beside the median of 8 */
nl('5·logi7.mean',{cite:'the record technique',mk:()=>({}),
  say:(p,x,nm)=>'nine finished jobs like a new one took 5, 6, 6, 7, 8, 8, 9 and 12 weeks and one far one '+nm+' weeks; give the mean, in weeks, to report beside the median',
  f:x=>{ const n=wh(x); return n&&n>=12&&n<=99?qd(Q(61+n),Q(9)):null; },
  w:x=>{ const n=wh(x); return W_r05logi7(qd(Q(61+n),Q(9)),[['the median is given, not the mean',8],['the far job is left out',qd(Q(61),Q(8))],['the sum is shared over eight jobs',qd(Q(61+n),Q(8))],['the far job is taken as the middle',n]]); },
  ln:(x,p,r)=>'(61 + '+qs(x)+') ÷ 9 = '+r});
/* discovery: customers needed in a year to customers a day over 300 open days, rounded up */
nl('5·logi7.day',{cite:'the discovery technique',mk:()=>({d:pick([300,250,360])}),
  say:(p,x,nm)=>'working back from the profit a café must make, it needs '+nm+' hundred customers a year, and it opens '+p.d+' days a year; give the customers it needs each day, rounded so as not to fall short',
  f:(x,p)=>{ const n=wh(x); return n&&n>=10&&n<=999&&(100*n)%p.d!==0?Q(Math.ceil(100*n/p.d)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05logi7(Q(Math.ceil(100*n/p.d)),[['the share is rounded down, so the café falls short',Math.floor(100*n/p.d)],['the year is taken as 365 days',Math.ceil(100*n/365)],['the hundreds are dropped',Math.ceil(n/p.d)||null],['the customers are counted for a week, not a day',Math.ceil(700*n/p.d)]]); },
  ln:(x,p,r)=>qs(x)+' × 100 ÷ '+p.d+', rounded up = '+r});
/* third-rule: the days a level passes down after keeping a third, k levels down */
nl('5·logi7.pass',{cite:'the third-rule technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a deadline is '+nm+' days off, and each level keeps a third of the time that reaches it and passes two thirds down; give the days that reach the level '+(p.k===1?'one step':p.k+' steps')+' below',
  f:(x,p)=>qpos(x)?qm(x,qpow(Q(2,3),p.k)):null,
  w:(x,p)=>W_r05logi7(qm(x,qpow(Q(2,3),p.k)),[['two thirds are kept and one third passed down',qm(x,qpow(Q(1,3),p.k))],['a third is taken off only once',qm(x,Q(2,3))],['a third of the first time is taken off at every level',qm(x,Q(3-p.k,3))],['each level keeps a third of what the top was given',qsub(x,qm(x,Q(p.k+1,3)))]]),
  ln:(x,p,r)=>qs(x)+' · (2/3)'+(p.k===1?'':p.k===2?'²':'³')+' = '+r});
sd('5·logi7.days','5·logi7','days to a deadline, weeks a job took, hundreds of customers',()=>pick([pick([27,18,9,54,36,81,12]),pick([12,15,20,24,30]),pick([400,300,200,120,500])]));
//@st
const P_r05logi7=(a,k)=>Q(Math.pow(a,k),Math.pow(3,k));
const V_r05logi7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* risk-table: what a risk would cost to its risk price, chance times cost */
T('5·logi7.risk','5·logi7','dollars','dollars','the risk-table technique',
  (q,c)=>{ const m=pk([[3,10],[1,50],[1,20],[1,2],[1,4],[1,10],[2,5]].filter(([a,b])=>{ const v=qm(q.v,Q(a,b)); return nice(v)&&v.q===1&&qf(q.v)<=60000; })); return m?{a:m[0],b:m[1]}:null; },
  p=>'that is what something that could go wrong with a plan would cost, and its chance is '+p.a+' in '+p.b+'; a risk’s risk price is its chance times its cost, what it costs on average over many plans like this one: find its risk price in dollars',
  (p,x)=>qm(x,Q(p.a,p.b)),
  (p,x)=>V_r05logi7(qm(x,Q(p.a,p.b)),[[x,'the risk is priced by its cost alone'],[qm(x,Q(p.b-p.a,p.b)),'the chance it does not happen is used'],[qd(x,Q(p.b)),'only the bottom of the chance is used'],[qm(x,Q(p.a)),'the cost is multiplied by the top of the chance only']]));
/* discovery: the profit a plan must make to the sales it needs, profit being a share of sales */
T('5·logi7.sales','5·logi7','dollars','dollars','the discovery technique',
  (q,c)=>{ const k=pk([10,10,8,5,4].filter(k=>qf(q.v)*k<=60000&&q.v.q===1)); return k?{k}:null; },
  p=>'that is the profit a year a new shop must make to be worth opening, and in shops like it the profit is about 1/'+p.k+' of sales; working back, undo the share: find the sales it needs in a year, in dollars',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r05logi7(qm(x,Q(p.k)),[[qd(x,Q(p.k)),'the share is taken again instead of undone'],[qa(x,qd(x,Q(p.k))),'the profit share is added on top of the profit'],[qm(x,Q(p.k-1)),'the profit is taken off the sales twice']]));
/* discovery: the sales a year to the customers needed each day, at a spend each and the days open, rounded up */
T('5·logi7.custom','5·logi7','dollars','people','the discovery technique',
  (q,c)=>{ const m=pk([[5,300],[5,300],[4,300],[8,250],[10,300],[6,360]].filter(([s,d])=>{ const v=qf(q.v)/(s*d); return v>=5&&v<=999&&Math.abs(v-Math.round(v))>1e-9; })); return m?{s:m[0],d:m[1]}:null; },
  p=>'that is the sales a year a café needs; a typical customer spends '+p.s+' dollars and it opens '+p.d+' days a year: find how many customers it needs each day, rounded so as not to fall short',
  (p,x)=>Q(Math.ceil(qf(x)/(p.s*p.d))),
  (p,x)=>{ const v=qf(x)/(p.s*p.d); return V_r05logi7(Q(Math.ceil(v)),[[Q(Math.floor(v)),'the share is rounded down, so the café falls short'],[Q(Math.ceil(qf(x)/p.s)),'the customers a year are given, not a day'],[Q(Math.ceil(qf(x)/(p.s*365))),'the year is taken as 365 open days'],[Q(Math.ceil(qf(x)*p.s/p.d)),'the sales are multiplied by the spend']]); });
/* third-rule: days given to the top to the days left for the people who carry it out, after three levels */
T('5·logi7.third','5·logi7','days','days','the third-rule technique',
  (q,c)=>{ const k=pk([1,2,3].filter(k=>{ const v=qm(q.v,P_r05logi7(2,k)); return nice(v)&&(v.q===1||v.q===2)&&qf(v)>=1; })); return k?{k}:null; },
  p=>'that is the time before a deadline, and '+(p.k===1?'one level of planners keeps':'each of '+p.k+' levels of planners, one below another, keeps')+' a third of the time that reaches it and passes two thirds down: find the days left for the crews below '+(p.k===1?'it':'the last level'),
  (p,x)=>qm(x,P_r05logi7(2,p.k)),
  (p,x)=>V_r05logi7(qm(x,P_r05logi7(2,p.k)),[[qm(x,P_r05logi7(1,p.k)),'each level keeps two thirds and passes one third down'],[qm(x,Q(3-p.k,3)),'each level takes a third of the first time, not of what reaches it'],[qm(x,Q(2,3)),'a third is taken off once only'],[qd(x,Q(p.k+1)),'the time is shared out evenly among the levels and the crews']]));
//@src
S('5·logi7.s_risk','5·logi7','dollars','what a mishap would cost',()=>{ const n=pk([600,2000,4000,6000,10000,20000,40000]), w=pk(WHO); return {v:Q(n),story:w+' lists what could go wrong with an outdoor event at '+AT()+'; one mishap would cost '+n.toLocaleString('en-US')+' dollars.'}; });
S('5·logi7.s_lead','5·logi7','days','time before a deadline',()=>{ const n=pk([9,18,27,36,54,81]), w=pk(WHO); return {v:Q(n),story:w+' is told at '+AT()+' that the work starts in '+n+' days.'}; });

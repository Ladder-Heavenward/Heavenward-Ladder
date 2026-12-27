/* 9·logi Is the Project on Budget and on Time? (planning and project management, rung 9). Techniques: piece-tree, crew, margin,
   earned-worth, earned-date, allowance. Money on the page is in thousands of pounds; dollars is the web's unit for it (the plan is scaled as a case).
   Numbers only from the page: parts of 16, 22 and 18 hours; worker days 24 over 6 days, biggest day 5; uplift 1.5 (on weeks; here on a cost); tasks padded to
   10 days, likely 6, half the padding kept; plan 10, 25, 45, 70, 90, 100 by months 1 to 6; value ratio 0.8; 99.9 per cent of
   43,200 minutes, a penalty promise of 99.5. Other part sizes, uplifts, ratios and plans the same shape are stated as cases.
   All techniques linked. */
//@nl
const W_r09logi=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* crew: worker days over d days, and a crew some day must hold; no plan's peak beats the larger of the two */
nl('9·logi.crew',{cite:'the crew technique',mk:()=>({d:pick([2,3,4,5,6,8,10]),b:pick([2,3,4,5,6,7])}),
  say:(p,x,nm)=>'tasks with slack need '+nm+' worker days in all over '+p.d+' days, and on some day a crew of '+p.b+' must work together; give the floor no plan’s busiest day can beat',
  f:(x,p)=>{ const n=wh(x); if(!(n>0)||n>999) return null; const a=Q(n,p.d); return qe(a,Q(p.b))?null:(qlt(a,Q(p.b))?Q(p.b):a); },
  w:(x,p)=>{ const n=wh(x), a=Q(n,p.d), r=qlt(a,Q(p.b))?Q(p.b):a; return W_r09logi(r,[['the smaller of the two is taken',qlt(a,Q(p.b))?a:Q(p.b)],['the average day and the crew are added',qa(a,Q(p.b))],['the worker days are taken as the crew',Q(n)],['the average is taken over one day fewer',p.d>1?Q(n,p.d-1):null],['the average is taken over one day more',Q(n,p.d+1)]]); },
  ln:(x,p,r)=>'peak ≥ larger of ('+qs(x)+' ÷ '+p.d+', '+p.b+') = '+r});
sd('9·logi.workdays','9·logi','worker days',()=>pick([24,30,36,40,48,60]));
//@st
const V_r09logi=(r,c)=>{ const o=[]; for(const lim of [12,60]) for(const [v,why] of c){ if(o.length>=3) break; if(!v||!(v.p>0)||v.q>lim||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PL_r09logi=[0,10,25,45,70,90,100];
/* piece-tree: one part's leaves in hours to the whole job, the other parts added, each leaf under one part */
T('9·logi.tree','9·logi','hours','hours','the piece-tree technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>2000) return null; const m=pk([[22,18],[16,18],[16,22],[10,12],[30,40],[8,14]]); return {a:m[0],b:m[1]}; },
  p=>'that is the sum of the leaf estimates under one part of a job split into a piece tree; the other two parts’ leaves add to '+p.a+' and '+p.b+' hours, and every piece of work sits under exactly one part: find the whole job’s estimate in hours',
  (p,x)=>qa(x,Q(p.a+p.b)),
  (p,x)=>V_r09logi(qa(x,Q(p.a+p.b)),[[qa(x,Q(p.a)),'a part is left out'],[qa(qm(x,Q(2)),Q(p.a+p.b)),'the part in hand is counted twice, as if under two branches'],[Q(p.a+p.b),'the part in hand is left out'],[qa(x,Q(p.b)),'a part is left out']]),{par:1});
/* margin: uplift a piece-tree estimate by the overrun of like jobs (the page uplifts weeks; a cost estimate is the same move, and dollars carry far more of the web) */
T('9·logi.uplift','9·logi','dollars','dollars','the margin technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>45000) return null; const us=[Q(3,2),Q(5,4),Q(2),Q(4,3)].filter(u=>nice(qm(q.v,u))), uw=us.filter(u=>qm(q.v,u).q===1), u=pk(uw.length?uw:us); return u?{u}:null; },
  p=>'that is the cost a piece tree gives for a job; of past jobs like it, eight in ten came in within '+qs(p.u)+' times their own estimates, and eight in ten is the share to cover: find the uplifted estimate in dollars',
  (p,x)=>qm(x,p.u),
  (p,x)=>V_r09logi(qm(x,p.u),[[qa(x,p.u),'the uplift is added, not multiplied'],[qm(x,qa(p.u,qn(Q(1)))),'only the overrun is given'],[qd(x,p.u),'the plan is divided by the uplift'],[qm(x,qm(p.u,p.u)),'the uplift is applied twice']]));
/* margin: padding out of every task, half of it kept as one margin at the chain's end: x(1 + r)/2 */
T('9·logi.buffer','9·logi','days','days','the margin technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>1000) return null; const r=pk([Q(3,5),Q(1,2),Q(2,3),Q(3,4),Q(4,5)].filter(r=>nice(qm(q.v,qm(qa(Q(1),r),Q(1,2))))&&nice(qm(q.v,r)))); return r?{r}:null; },
  p=>'that is a chain of tasks planned with padding on each; each task likely takes '+qs(p.r)+' of its padded time, so the padding is taken out of every task and half of it kept as one margin at the chain’s end: find the chain’s new length in days',
  (p,x)=>qm(x,qm(qa(Q(1),p.r),Q(1,2))),
  (p,x)=>V_r09logi(qm(x,qm(qa(Q(1),p.r),Q(1,2))),[[qm(x,p.r),'all the padding is dropped and no margin is kept'],[qm(x,qm(qa(Q(1),qn(p.r)),Q(1,2))),'only the margin is given'],[x,'the padding is left on every task'],[qm(x,qa(p.r,qm(qa(Q(1),qn(p.r)),Q(2)))),'twice the padding is kept, not half']]));
/* earned-worth: budget to forecast final cost, budget over the value ratio */
T('9·logi.forecast','9·logi','dollars','dollars','the earned-worth technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>60000) return null; const vs=[Q(4,5),Q(2,3),Q(3,4),Q(5,6),Q(5,4)].filter(v=>nice(qd(q.v,v))), vw=vs.filter(v=>qd(q.v,v).q===1), v=pk(vw.length?vw:vs); return v?{v}:null; },
  p=>'that is a job’s budget; so far the work done, priced at the budget’s prices, over the money really spent is '+qs(p.v)+': if the rest goes as it has, find the forecast final cost in dollars',
  (p,x)=>qd(x,p.v),
  (p,x)=>V_r09logi(qd(x,p.v),[[qm(x,p.v),'the budget is multiplied by the value ratio'],[qa(qd(x,p.v),qn(x)),'only the overrun is given'],[x,'the budget is taken as the final cost'],[qm(x,qa(Q(2),qn(p.v))),'the ratio’s gap from one is added as a share of the budget']]));
/* earned-date: earned worth to the date the plan reached it, run backwards along the straight piece (the page's plan, scaled; in dollars, which carry far more of the web) */
T('9·logi.slip','9·logi','dollars','months','the earned-date technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const s=pk([1,2,3,4,5,10,20,30,40,50,100,200,300,500].filter(s=>{ const B=100*s; if(!(qf(q.v)<B)) return false; const m=PL_r09logi.findIndex((a,i)=>i<6&&qf(q.v)>a*s&&qf(q.v)<=PL_r09logi[i+1]*s); if(m<0) return false; return nice(qa(Q(m),qd(qa(q.v,Q(-PL_r09logi[m]*s)),Q((PL_r09logi[m+1]-PL_r09logi[m])*s)))); })); if(!s) return null;
    const m=PL_r09logi.findIndex((a,i)=>i<6&&qf(q.v)>a*s&&qf(q.v)<=PL_r09logi[i+1]*s); return {s,m}; },
  p=>'that is a job’s earned worth at a date; its plan said the work done would be worth '+PL_r09logi.slice(1).map(a=>(a*p.s).toLocaleString('en-US')).join(', ')+' dollars by the ends of months 1 to 6, climbing straight between month ends: find the earned date, the month at which the plan reached that worth',
  (p,x)=>qa(Q(p.m),qd(qa(x,Q(-PL_r09logi[p.m]*p.s)),Q((PL_r09logi[p.m+1]-PL_r09logi[p.m])*p.s))),
  (p,x)=>V_r09logi(qa(Q(p.m),qd(qa(x,Q(-PL_r09logi[p.m]*p.s)),Q((PL_r09logi[p.m+1]-PL_r09logi[p.m])*p.s))),[[Q(p.m),'the month end before is read'],[Q(p.m+1),'the month end after is read'],[qd(qm(x,Q(6)),Q(100*p.s)),'the plan is taken as straight from start to finish'],[qa(Q(p.m),qd(qa(x,Q(-PL_r09logi[p.m]*p.s)),Q(PL_r09logi[p.m+1]*p.s))),'the step is taken as the month’s whole worth, not the climb in it']]));
/* allowance: minutes in the period to bad minutes allowed, the minutes times the share left by the promise */
T('9·logi.allow','9·logi','minutes','minutes','the allowance technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>99999) return null; const m=pk([['99.9',Q(1,1000)],['99.5',Q(1,200)],['99',Q(1,100)],['99.95',Q(1,2000)],['98',Q(1,50)]].filter(([s,b])=>nice(qm(q.v,b)))); return m?{s:m[0],b:m[1]}:null; },
  p=>'that is the minutes in a service period; a team promises its site will be working in at least '+p.s+' per cent of them: find the allowance of bad minutes the promise leaves',
  (p,x)=>qm(x,p.b),
  (p,x)=>V_r09logi(qm(x,p.b),[[qm(x,qa(Q(1),qn(p.b))),'the good minutes are given'],[qm(x,qm(p.b,Q(100))),'the per cent left is used as a share without dividing by a hundred'],[qm(x,qm(p.b,Q(10))),'the share left is read one place out']]));
//@src
S('9·logi.s_budget','9·logi','dollars','a job’s budget',()=>{ const n=pk([6000,8000,10000,12000,20000,30000]), w=pk(WHO); return {v:Q(n),story:w+' signs off a job’s budget at '+AT()+': '+n.toLocaleString('en-US')+' dollars.'}; });
S('9·logi.s_plan','9·logi','dollars','a piece tree’s cost',()=>{ const n=pk([4000,6000,8000,12000,20000,30000]), w=pk(WHO); return {v:Q(n),story:w+' adds up the priced leaves of a piece tree for a fit-out at '+AT()+': '+n.toLocaleString('en-US')+' dollars.'}; });
S('9·logi.s_period','9·logi','minutes','a service period',()=>{ const n=pk([1440,10080,43200]), w=pk(WHO); return {v:Q(n),story:w+' counts the minutes in a service period at '+AT()+': '+n.toLocaleString('en-US')+'.'}; });

/* 9·econ2 What Does One Item Really Cost to Make? (economics, rung 9). Techniques: high-and-low, rebuilt-budget, price-and-quantity,
   driver-rate, whole-unit-equal, parked-cost, together, joint-cost, inside-price, empty-running, all-in-rate, element-plan,
   contract-form, earned-value. Money on the page has no unit; dollars is the web's unit for it. Numbers only from the page: bill
   260 + 0.6 a loaf; oak 15 planned, 16 paid a metre; 7,200 over 600 running hours (12), 4,800 over 40 setups (120); pigment all in,
   mixing half done; fixed 6 a cheese; joint shares of 4,500 by litres 1/5, by sales value 2/5, by weights 1/3 for first grade;
   mill cost 18, outside price 30; empty share 90/240 = 3/8, 0.8 a kilometre; whole cost over 1,600 hours worked of 1,800 paid;
   frame 300, roof 120, finishes 150, pipes and wiring 180 a square metre; cost plus a tenth; earned 12,000 over spent 15,000.
   Other cases (price gaps, pools, hours, ceilings) are stated as cases.
   No link: high-and-low needs two readings at once, not one amount carried in; together solves two equations in two unknowns at
   once, and its shares are tied to one example. */
//@nl
const W_r09econ2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* rebuilt-budget: the cost line read at the count really made, start plus step times count */
nl('9·econ2.rebuilt',{cite:'the rebuilt-budget technique',mk:()=>pick([{s:60,k:Q(1,2)},{s:100,k:Q(1,4)},{s:40,k:Q(3,5)},{s:150,k:Q(2)}]),
  say:(p,x,nm)=>'a power bill follows the line '+p.s+' plus '+qs(p.k)+' a loaf, and '+nm+' loaves were really baked; give the rebuilt budget, the line read at the count really made',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=400?qa(Q(p.s),qm(x,p.k)):null; },
  w:(x,p)=>W_r09econ2(qa(Q(p.s),qm(x,p.k)),[['the fixed start is left out',qm(x,p.k)],['the step is added, not multiplied by the count',qa(Q(p.s),qa(x,p.k))],['the start is charged on every loaf',qm(x,qa(Q(p.s),p.k))]]),
  ln:(x,p,r)=>p.s+' + '+qs(p.k)+' × '+qs(x)+' = '+r});
/* whole-unit-equal: finished units plus part-finished units times the fraction done */
nl('9·econ2.equals',{cite:'the whole-unit-equal technique',mk:()=>pick([{n:20,h:Q(1,2)},{n:40,h:Q(1,4)},{n:12,h:Q(3,4)},{n:30,h:Q(1,3)},{n:10,h:Q(1,2)}]),
  say:(p,x,nm)=>'a flow of paint finishes '+nm+' tins and leaves '+p.n+' in the tanks with '+qs(p.h)+' of their mixing done; give the whole-tin equals for the mixing',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=800?qa(x,qm(Q(p.n),p.h)):null; },
  w:(x,p)=>W_r09econ2(qa(x,qm(Q(p.n),p.h)),[['the tins in the tanks are counted as whole',qa(x,Q(p.n))],['the tins in the tanks are left out',x],['the part not done is counted',qa(x,qm(Q(p.n),qa(Q(1),qn(p.h))))]]),
  ln:(x,p,r)=>qs(x)+' + '+qs(p.h)+' × '+p.n+' = '+r});
/* parked-cost: the profit gap is the units added to stock times the fixed cost per unit */
nl('9·econ2.parked',{cite:'the parked-cost technique',mk:()=>({k:pick([2,3,5,6,8])}),
  say:(p,x,nm)=>'in a month a dairy adds '+nm+' cheeses to its store, and fixed cost is counted into each cheese at '+p.k+' a cheese; give how much higher the month’s profit reads than with all fixed cost charged to the month',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n*p.k<=999?Q(n*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r09econ2(Q(n*p.k),[['the units added to stock are given, not their parked cost',n],['the parked cost is taken for one cheese only',p.k],['the fixed cost is divided by the units, not multiplied',Q(n,p.k)],['the gap is taken to be nothing but one cheese more',n*p.k+p.k]]); },
  ln:(x,p,r)=>(wh(x)===1?'1 cheese':qs(x)+' cheeses')+' × '+p.k+' = '+r});
/* inside-price: the selling part's gain a sack at inside price t is t less its extra cost, while t lies in the right range */
nl('9·econ2.inside',{cite:'the inside-price technique',mk:()=>pick([{c:18,o:30},{c:12,o:20},{c:20,o:35},{c:5,o:12},{c:2,o:10},{c:30,o:60},{c:40,o:100}]),
  say:(p,x,nm)=>'a mill grinds flour at '+p.c+' a sack in extra cost and other mills sell it at '+p.o+'; at an inside price of '+nm+' a sack to the firm’s own bakery, give the mill’s gain a sack',
  f:(x,p)=>{ const t=wh(x); return t&&t>p.c&&t<=p.o?Q(t-p.c):null; },
  w:(x,p)=>{ const t=wh(x); return W_r09econ2(Q(t-p.c),[['the outside price is used, not the inside price',p.o-p.c],['the inside price is taken as the gain',t],['the gap to the outside price is given',p.o-t]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.c+' = '+r});
/* empty-running: the cost per paid kilometre is the cost per kilometre run over one less the empty share */
nl('9·econ2.paidcost',{cite:'the empty-running technique',mk:()=>({e:pick([Q(1,2),Q(1,3),Q(1,4),Q(3,8),Q(2,5)])}),
  say:(p,x,nm)=>'a van costs '+nm+' a kilometre run, and '+qs(p.e)+' of its kilometres are run empty; give the cost per paid kilometre',
  f:(x,p)=>qpos(x)?qd(x,qsub(Q(1),p.e)):null,
  w:(x,p)=>W_r09econ2(qd(x,qsub(Q(1),p.e)),[['the cost is multiplied by the paid share',qm(x,qsub(Q(1),p.e))],['the empty share is added to the cost',qa(x,p.e)],['the cost is divided by the empty share',qd(x,p.e)]]),
  ln:(x,p,r)=>qs(x)+' ÷ (1 − '+qs(p.e)+') = '+r});
sd('9·econ2.counts','9·econ2','loaves, tins, cheeses and inside prices',()=>pick([pick([10,20,40,100,200]),pick([20,24,25,28,30]),pick([1,2,5,10,50])]));
//@st
const V_r09econ2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999*v.q||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r09econ2=a=>a.p/a.q;
/* price-and-quantity: metres used to the price part of the gap, the price gap times the real quantity */
T('9·econ2.price','9·econ2','metres','dollars','the price-and-quantity technique',
  q=>{ const c=pk([[15,16],[15,17],[12,13],[20,22]].filter(([P,R])=>nice(qm(q.v,Q(R-P)))&&F_r09econ2(q.v)<=5000)); return c?{P:c[0],R:c[1]}:null; },
  p=>'that is the oak really used for a month’s chairs; it was planned at '+p.P+' dollars a metre and bought at '+p.R+', and the price part of the overspend is the price gap times the quantity really used: find the price part in dollars',
  (p,x)=>qm(x,Q(p.R-p.P)),
  (p,x)=>V_r09econ2(qm(x,Q(p.R-p.P)),[[qm(x,Q(p.R)),'the whole real price is used, not the gap'],[qm(x,Q(p.P)),'the planned price is used, not the gap'],[qm(x,Q(p.R+p.P)),'the two prices are added']]));
/* driver-rate: a pool that follows running hours to a rate an hour */
T('9·econ2.driver','9·econ2','dollars','dollars an hour','the driver-rate technique',
  q=>{ const c=pk([[600,40],[400,20],[500,25],[800,40]].filter(([h])=>nice(qd(q.v,Q(h)))&&F_r09econ2(q.v)>=h)); return c?{h:c[0],s:c[1]}:null; },
  p=>'that is the part of a print shop’s shared costs for a month that follows the press’s running hours; the press runs '+p.h+' hours and is set up '+p.s+' times a month, and a rate is a pool over the amount of its own driver: find the rate in dollars an hour',
  (p,x)=>qd(x,Q(p.h)),
  (p,x)=>V_r09econ2(qd(x,Q(p.h)),[[qd(x,Q(p.s)),'the pool is spread over the setups, a driver it does not follow'],[qd(x,Q(p.h+p.s)),'hours and setups are added into one driver'],[qd(x,Q(12*p.h)),'a month’s pool is spread over a year’s hours']]));
/* all-in-rate: a year's whole cost of a worker to an hour on site, over the hours worked, not paid */
T('9·econ2.allin','9·econ2','dollars','dollars an hour','the all-in-rate technique',
  q=>{ const c=pk([[1600,1800],[1500,1800],[1600,2000],[1200,1500],[1000,1200],[800,1000],[400,500],[200,250]].filter(([h])=>nice(qd(q.v,Q(h)))&&F_r09econ2(q.v)>=h)); return c?{h:c[0],P:c[1]}:null; },
  p=>'that is a year’s whole cost of one worker, pay and every addition; of the '+p.P.toLocaleString('en-US')+' hours paid, '+p.h.toLocaleString('en-US')+' are spent working: find the all-in cost of an hour worked, in dollars an hour',
  (p,x)=>qd(x,Q(p.h)),
  (p,x)=>V_r09econ2(qd(x,Q(p.h)),[[qd(x,Q(p.P)),'the hours paid are used, not the hours worked'],[qd(x,Q(p.P-p.h)),'the hours not worked are used'],[qd(x,Q(52)),'the year is cut into weeks, not hours']]));
/* joint-cost: one pressing's cost to the part charged to first grade, by the rule chosen */
T('9·econ2.joint','9·econ2','dollars','dollars','the joint-cost technique',
  (q,c)=>{ const R=[['litres',Q(1,5)],['sales value',Q(2,5)],['fixed weights 3, 2 and 1',Q(1,3)]], m=pk(R.filter(r=>nice(qm(q.v,r[1])))); return m?{r:m[0],k:m[1],o:R.filter(r=>r!==m).map(r=>r[1])}:null; },
  p=>'that is the cost of one olive pressing, which gives 100 litres of first grade at 24 a litre, 200 of second at 12 and 200 of lamp oil at 6; the cost is shared by '+p.r+': find the part charged to first grade, in dollars',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r09econ2(qm(x,p.k),[[qm(x,p.o[0]),'another sharing rule is used'],[qm(x,p.o[1]),'a third sharing rule is used'],[qm(x,Q(1,3)),'the cost is split evenly among the three grades'],[qm(x,Q(1,2)),'first grade is taken to carry half, as the dearest']]));
/* element-plan: square metres of floor to an early cost, the elements' rates added */
T('9·econ2.element','9·econ2','square metres','dollars','the element-plan technique',
  q=>{ const v=qm(q.v,Q(750)); return nice(v)&&F_r09econ2(v)<=99999?{}:null; },
  ()=>'that is the floor of an extension, priced element by element at 300 dollars a square metre for the frame, 120 for the roof, 150 for the finishes and 180 for pipes and wiring: find the early cost in dollars',
  (p,x)=>qm(x,Q(750)),
  (p,x)=>V_r09econ2(qm(x,Q(750)),[[qm(x,Q(300)),'only the frame is priced'],[qm(x,Q(570)),'the pipes and wiring are left out'],[qm(x,Q(600)),'the roof and the finishes are left out']]));
/* earned-value: the whole budget to the forecast final cost, over the cost ratio earned over spent */
T('9·econ2.forecast','9·econ2','dollars','dollars','the earned-value technique',
  q=>{ const c=pk([[4,5],[9,10],[3,4],[5,4],[5,6]].filter(([e,s])=>nice(qm(q.v,Q(s,e)))&&F_r09econ2(q.v)*s/e<=99999)); return c?{e:c[0],s:c[1]}:null; },
  p=>'that is the whole budget of a job; so far the work done, priced at the budget’s rate, is '+p.e+' for every '+p.s+' spent, and if spending keeps this rate the final cost is the budget over the cost ratio: find the forecast in dollars',
  (p,x)=>qm(x,Q(p.s,p.e)),
  (p,x)=>V_r09econ2(qm(x,Q(p.s,p.e)),[[qm(x,Q(p.e,p.s)),'the budget is multiplied by the cost ratio, not divided'],[x,'the budget is taken as the final cost'],[qa(x,Q(p.s-p.e>0?p.s-p.e:p.e-p.s)),'the gap of '+Math.abs(p.s-p.e)+' is added once, as money']]));
/* contract-form: a job's real cost to what the owner pays at cost plus a tenth with a ceiling */
T('9·econ2.ceiling','9·econ2','dollars','dollars','the contract-form technique',
  (q,c)=>{ const v=F_r09econ2(q.v); if(q.v.q!==1||v<100||v>80000) return null; const C=pk([2,5,10,20,50,100,200,500].map(k=>k*100).filter(C=>C>=v*0.95&&C<=v*1.25&&C!==v*1.1)); return C?{C}:null; },
  p=>'that is the real cost of a building job under cost plus a tenth with a ceiling of '+p.C.toLocaleString('en-US')+' dollars, so the owner pays the lesser of the cost and a tenth on top, and the ceiling: find what the owner pays, in dollars',
  (p,x)=>{ const a=qm(x,Q(11,10)); return F_r09econ2(a)<p.C?a:Q(p.C); },
  (p,x)=>{ const a=qm(x,Q(11,10)), lo=F_r09econ2(a)<p.C; return V_r09econ2(lo?a:Q(p.C),[[lo?Q(p.C):a,lo?'the ceiling is paid though the cost plus a tenth is below it':'the ceiling is forgotten'],[x,'the tenth on top is forgotten'],[qm(x,Q(1,10)),'only the tenth is given'],[qa(Q(p.C),qm(x,Q(1,10))),'a tenth is added on top of the ceiling']]); },{par:1});
/* empty-running: kilometres run to kilometres that carry a paying load */
T('9·econ2.paid','9·econ2','kilometres','kilometres','the empty-running technique',
  q=>{ const e=pk([Q(3,8),Q(1,4),Q(1,3),Q(2,5)].filter(e=>nice(qm(q.v,qa(Q(1),qn(e)))))); return e?{e}:null; },
  p=>'that is how far a delivery van runs in a day, and its empty share, the kilometres run empty over all the kilometres run, is '+qs(p.e)+': find the kilometres that carry a paying load',
  (p,x)=>qm(x,qa(Q(1),qn(p.e))),
  (p,x)=>V_r09econ2(qm(x,qa(Q(1),qn(p.e))),[[qm(x,p.e),'the empty kilometres are given'],[qd(x,qa(Q(1),qn(p.e))),'the kilometres are divided by the paid share'],[qm(x,qa(Q(1),p.e)),'the empty share is added, not taken away']]));
//@src
S('9·econ2.s_worker','9·econ2','dollars','a worker’s year',()=>{ const n=pk([40000,44000,48000,30000,36000]), w=pk(WHO); return {v:Q(n),story:w+' adds up a year’s pay, holiday and sick pay, taxes on pay and tools for one bricklayer at '+AT()+': '+n.toLocaleString('en-US')+' dollars.'}; });
S('9·econ2.s_pool','9·econ2','dollars','a month’s shared costs',()=>{ const n=pk([4800,6000,7200,8000,12000]), w=pk(WHO); return {v:Q(n),story:w+' adds up a print shop’s shared running costs for a month at '+AT()+': '+n.toLocaleString('en-US')+' dollars.'}; });
S('9·econ2.s_van','9·econ2','kilometres','a van’s day',()=>{ const n=pk([120,160,200,240,320]), w=pk(WHO); return {v:Q(n),story:w+' reads a delivery van’s meter at '+AT()+' after a day: '+n+' kilometres run.'}; });

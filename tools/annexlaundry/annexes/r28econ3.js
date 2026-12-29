/* 28·econ3 Where Do Two Traders Stop Swapping? (economics, rung 28). Techniques: stopping-curve, clearing-price, equal-budget,
   cheapest-mix, scale-and-swap, efficient-bargain.
   Numbers from the page: 10 apples and 10 rolls, Joy's rate 2y/x, Randy's (10 − y)/(2(10 − x)), the stopping curve y = 10x/(40 − 3x);
   Joy's stock worth 2p + 8, two thirds on apples, x_J = 2(2p + 8)/(3p), clearing at p = 1; Sarah spends three quarters of a token on
   the kiln, Claire a quarter, kiln price 1, Sarah's share 3/4; chairs K^½L^½, worker 16 and machine 4, K/L = 4, cost 2q√(wr),
   16 a chair; ease of swapping 1/(1 − ρ); the yard 40√L, outside wage 4, jobs where 20/√L = 4, L = 25.
   Other apples, prices, shares, outputs and wages are made-up cases. All techniques linked. */
//@nl
const W_r28econ3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r28econ3=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* stopping-curve: 2y/x = (10 − y)/(2(10 − x)) gives y = 10x/(40 − 3x) */
nl('28·econ3.stop',{cite:'the stopping-curve technique',mk:()=>({}),
  say:(p,x,nm)=>'two traders share 10 apples and 10 rolls; the first would give 2y/x rolls for one more apple, the second (10 − y)/(2(10 − x)) in the first’s measures; the first holds '+nm+' apples: give the rolls she holds where the two curves touch',
  f:x=>x.p>0&&qlt(x,Q(10))?G_r28econ3(qd(qm(Q(10),x),qsub(Q(40),qm(Q(3),x)))):null,
  w:x=>W_r28econ3(qd(qm(Q(10),x),qsub(Q(40),qm(Q(3),x))),[['the second trader’s 2 is left out',qd(qm(Q(10),x),qsub(Q(20),x))],['both rates are written the wrong way up, which puts the split on the diagonal',x],['the first trader’s rate alone is set to 1, a swap one for one',qd(x,Q(2))]]),
  ln:(x,p,r)=>'y = 10 · '+qs(x)+' ÷ (40 − 3 · '+qs(x)+') = '+r});
/* clearing-price: Joy's stock of 2 apples and 8 rolls is worth 2p + 8, two thirds of it spent on apples at p */
nl('28·econ3.joy',{cite:'the clearing-price technique',mk:()=>({}),
  say:(p,x,nm)=>'a trader holds 2 apples and 8 rolls, an apple is called at '+nm+' rolls, and she spends two thirds of what her stock is worth on apples; give the apples she wants',
  f:x=>x.p>0?G_r28econ3(qd(qm(Q(2),qa(qm(Q(2),x),Q(8))),qm(Q(3),x))):null,
  w:x=>W_r28econ3(qd(qm(Q(2),qa(qm(Q(2),x),Q(8))),qm(Q(3),x)),[['one third is spent on apples, not two thirds',qd(qa(qm(Q(2),x),Q(8)),qm(Q(3),x))],['the spending is not divided by the price of an apple',qd(qm(Q(2),qa(qm(Q(2),x),Q(8))),Q(3))],['the price is put on the rolls, not the apples',qd(qm(Q(2),qa(Q(2),qm(Q(8),x))),qm(Q(3),x))]]),
  ln:(x,p,r)=>'2(2 · '+qs(x)+' + 8) ÷ (3 · '+qs(x)+') = '+r});
/* equal-budget: one token each, Sarah spends 3/4 of hers on the kiln and Claire s; the kiln's price is 3/4 + s */
nl('28·econ3.kiln',{cite:'the equal-budget technique',mk:()=>({}),
  say:(p,x,nm)=>'two club members each get one play token to share a week of kiln time; one spends 3/4 of her token on the kiln and the other spends '+nm+' of hers on it, and the price clears the one week; give the share of the kiln week the first one gets',
  f:x=>x.p>0&&qlt(x,Q(1))?G_r28econ3(qd(Q(3),qa(Q(3),qm(Q(4),x)))):null,
  w:x=>W_r28econ3(qd(Q(3),qa(Q(3),qm(Q(4),x))),[['her share of money is taken as her share of the kiln',Q(3,4)],['the other member’s share is given',qd(qm(Q(4),x),qa(Q(3),qm(Q(4),x)))],['the kiln’s price is given',qa(Q(3,4),x)]]),
  ln:(x,p,r)=>'p = 3/4 + '+qs(x)+', share = (3/4) ÷ p = '+r});
/* cheapest-mix: L = q√(r/w) at the touching point */
nl('28·econ3.workers',{cite:'the cheapest-mix technique',mk:()=>pick([{w:16,r:4,s:Q(1,2)},{w:9,r:4,s:Q(2,3)},{w:4,r:9,s:Q(3,2)},{w:25,r:4,s:Q(2,5)},{w:1,r:4,s:Q(2)}]),
  say:(p,x,nm)=>'a workshop makes K^½L^½ chairs a day from machine hours K and worker hours L, a worker costing '+p.w+' an hour and a machine '+p.r+', and must make '+nm+' chairs; give the worker hours in the cheapest mix',
  f:(x,p)=>x.p>0?G_r28econ3(qm(x,p.s)):null,
  w:(x,p)=>W_r28econ3(qm(x,p.s),[['the root of the price ratio is forgotten',qm(x,Q(p.r,p.w))],['the machine hours are given',qd(x,p.s)],['the inputs are used one for one',x]]),
  ln:(x,p,r)=>'L = q√(r/w) = '+qs(x)+' × √('+p.r+'/'+p.w+') = '+r});
/* scale-and-swap: the ease of swapping for (K^ρ + L^ρ)^(1/ρ) is 1/(1 − ρ) */
nl('28·econ3.ease',{cite:'the scale-and-swap technique',mk:()=>({}),
  say:(p,x,nm)=>'a workshop’s output is (K^ρ + L^ρ)^(1/ρ) with ρ = '+nm+'; give the ease of swapping between its inputs, the share change in K/L for a share change in w/r',
  f:x=>x.p>0&&qlt(x,Q(1))?G_r28econ3(qd(Q(1),qsub(Q(1),x))):null,
  w:x=>W_r28econ3(qd(Q(1),qsub(Q(1),x)),[['one less ρ is given, not turned over',qsub(Q(1),x)],['ρ itself is turned over',qd(Q(1),x)],['the power ρ − 1 is read as the ease, in its size',qsub(Q(1),x)],['ρ over one less ρ is given',qd(x,qsub(Q(1),x))],['the ease of the K^aL^b rule, 1, is used for every ρ',Q(1)]]),
  ln:(x,p,r)=>'1 ÷ (1 − '+qs(x)+') = '+r});
/* efficient-bargain: jobs where the worth of one more worker, 20/√L, equals the outside wage */
nl('28·econ3.jobs',{cite:'the efficient-bargain technique',mk:()=>({}),
  say:(p,x,nm)=>'a yard brings in 40√L a day with L workers, and the workers, bargaining as one over pay and jobs together, could each earn '+nm+' a day elsewhere; give the jobs on the bargain neither side can better',
  f:x=>x.p>0?G_r28econ3(qd(Q(400),qm(x,x))):null,
  w:x=>W_r28econ3(qd(Q(400),qm(x,x)),[['the jobs on the yard’s demand curve at the wage the workers would name, twice the outside wage',qd(Q(100),qm(x,x))],['the square root is forgotten, 20/L set to the wage',qd(Q(20),x)],['the wage is not squared',qd(Q(400),x)]]),
  ln:(x,p,r)=>'20/√L = '+qs(x)+', so L = 400 ÷ '+qs(x)+'² = '+r});
sd('28·econ3.figures','28·econ3','apples, prices, shares and wages',()=>pick([Q(2),Q(4),Q(5),Q(1),Q(1,4),Q(1,2),Q(3,4),Q(8),Q(12),Q(6),Q(1,3)]));
//@st
const SI_r28econ3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r28econ3=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r28econ3(v)&&v.p/v.q<=99999;
const V_r28econ3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r28econ3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* cheapest-mix: chairs to dollars of least cost, C = 2q√(wr) */
const CM_r28econ3=[[16,4,16],[9,4,12],[25,4,20],[8,2,8],[18,2,12],[1,4,4]];
const WM_r28econ3=(p,x)=>V_r28econ3(qm(x,Q(p.c)),[[qm(x,Q(p.w+p.r)),'one hour of each input is taken for every chair'],[qm(x,Q(p.c/2)),'the 2 of 2q√(wr) is forgotten'],[qm(x,Q(2*Math.min(p.w,p.r))),'every hour is bought of the cheaper input']]);
T('28·econ3.mix','28·econ3','chairs','dollars','the cheapest-mix technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk(CM_r28econ3.filter(([w,r,k])=>OK_r28econ3(qm(q.v,Q(k)))&&WM_r28econ3({w,r,c:k},q.v).length===3)); return c?{w:c[0],r:c[1],c:c[2]}:null; },
  p=>'those are the chairs a workshop must make, its output K^½L^½ from machine hours K and worker hours L, with a worker at '+p.w+' dollars an hour and a machine at '+p.r+'; at the cheapest mix K/L = w/r and the least cost is 2q√(wr): find that least cost in dollars',
  (p,x)=>qm(x,Q(p.c)),
  (p,x)=>WM_r28econ3(p,x));
/* efficient-bargain: dollars a day of outside wage to the jobs of the bargain, L = 400/w₀² */
const WJ_r28econ3=(p,x)=>V_r28econ3(qd(Q(400),qm(x,x)),[[qd(Q(100),qm(x,x)),'the jobs on the yard’s demand curve at the wage the workers would name are given'],[qd(Q(20),x),'the square root is forgotten, 20/L set to the wage'],[qd(Q(400),x),'the wage is not squared']]);
T('28·econ3.bargain','28·econ3','dollars a day','people','the efficient-bargain technique',
  (q,c)=>{ const v=q.v; if(!(v.p>0)) return null; const L=qd(Q(400),qm(v,v)); return L.q===1&&L.p>=4&&L.p<=400&&WJ_r28econ3({},v).length===3?{}:null; },
  ()=>'that is what a worker could earn elsewhere, while a yard brings in 40√L dollars a day with L workers and its workers bargain as one over pay and jobs together; the bargain neither side can better hires until one more worker’s worth, 20/√L, equals that outside wage: find the jobs',
  (p,x)=>qd(Q(400),qm(x,x)),
  (p,x)=>WJ_r28econ3(p,x));
//@src
S('28·econ3.s_order','28·econ3','chairs','an order of chairs',()=>{ const n=pk([4,5,8,10,20,25,50]), w=pk(WHO); return {v:Q(n),story:w+' takes an order at '+AT()+' for '+n+' chairs a day.'}; });
S('28·econ3.s_out','28·econ3','dollars a day','a wage elsewhere',()=>{ const n=pk([2,4,5,10,20]), w=pk(WHO); return {v:Q(n),story:w+' finds that a yard worker at '+AT()+' could earn '+n+' dollars a day elsewhere, in a classroom model of a bargain.'}; });

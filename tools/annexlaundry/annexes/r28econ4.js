/* 28·econ4 What Does a Budget Reveal About Taste? (economics, rung 28). Techniques: income-blind and fixed-bundle, floor-first,
   fixed-ease, shown-above, give-back, add-up, taste-behind.
   Numbers from the page: worth ln x + y gives x = 1/pₓ whatever the budget; min(x, 2y) gives x = m/(pₓ + p_y/2); floors of 20 food
   and 10 heating at 1 and 2, food 20 + ¼(m − 40) (35 at 100, 60 at 200); spending ratio (pₓ/p_y)^(1 − σ), σ = 2 halves it when
   pₓ doubles; half on coffee, coffee from 1 to 4, give back e(4, 1, u₀) − 100 = 100, avoid 100 − e(1, 1, u₁) = 50, so give back
   m(√P − 1) and avoid m(1 − 1/√P); 100 moved from a quarter-on-food household to a half-on-food one raises food spending by 25;
   the switch term S₁₂ = 2/3 + 1 × 1/3 = 1 at all prices 1, budget 3. Other budgets, prices, rises and shares are made-up cases.
   No link: the shown-above technique gives a verdict, a taste fits or not, by comparing basket costs, not an amount to carry. */
//@nl
const W_r28econ4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r28econ4=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* income-blind: worth a ln x + y gives a/x = pₓ, so x = a/pₓ whatever the budget */
nl('28·econ4.cups',{cite:'the income-blind and fixed-bundle technique',mk:()=>({a:pick([1,2,3,6,12])}),
  say:(p,x,nm)=>'a shopper’s worth is '+(p.a===1?'':p.a+' × ')+'ln x + y for x cups of coffee and y dollars of everything else, the budget large enough, and a cup costs '+nm+' dollars; give the cups bought',
  f:(x,p)=>x.p>0?G_r28econ4(qd(Q(p.a),x)):null,
  w:(x,p)=>W_r28econ4(qd(Q(p.a),x),[['the price is multiplied, not divided',qm(Q(p.a),x)],['the fraction is turned over',qd(x,Q(p.a))],['the '+p.a+' in front of the log is left out',qd(Q(1),x)],['the slope of ln x is taken as x itself',qm(Q(p.a),x)]]),
  ln:(x,p,r)=>p.a+'/x = '+qs(x)+', so x = '+p.a+' ÷ '+qs(x)+' = '+r});
/* fixed-bundle: worth min(x, 2y), the budget over one bundle's price */
nl('28·econ4.bundle',{cite:'the income-blind and fixed-bundle technique',mk:()=>pick([{px:1,py:2},{px:2,py:2},{px:1,py:4},{px:3,py:2},{px:2,py:4}]),
  say:(p,x,nm)=>'a tea drinker takes one slice of lemon with every two cups, worth min(x, 2y), with '+nm+' dollars to spend, cups at '+p.px+' and slices at '+p.py+'; give the cups bought',
  f:(x,p)=>x.p>0?G_r28econ4(qd(x,Q(2*p.px+p.py,2))):null,
  w:(x,p)=>W_r28econ4(qd(x,Q(2*p.px+p.py,2)),[['one slice is bought with every cup',qd(x,Q(p.px+p.py))],['two slices are bought with every cup',qd(x,Q(p.px+2*p.py))],['the slices are forgotten',qd(x,Q(p.px))]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+p.px+' + '+p.py+'/2) = '+r});
/* floor-first: food x = 20 + ¼(m − 40) with floors of 20 food at 1 and 10 heating at 2 */
nl('28·econ4.floor',{cite:'the floor-first technique',mk:()=>({}),
  say:(p,x,nm)=>'a household’s worth is ¼ ln(x − 20) + ¾ ln(y − 10) for food x at 1 a unit and heating y at 2, and its budget is '+nm+'; give the food it buys',
  f:x=>qlt(Q(40),x)?G_r28econ4(qa(Q(20),qd(qsub(x,Q(40)),Q(4)))):null,
  w:x=>W_r28econ4(qa(Q(20),qd(qsub(x,Q(40)),Q(4))),[['the floors are forgotten, a quarter of the whole budget',qd(x,Q(4))],['the floors are not taken off the budget before the split',qa(Q(20),qd(x,Q(4)))],['the food floor is not added back',qd(qsub(x,Q(40)),Q(4))],['only the food floor is taken off the budget',qa(Q(20),qd(qsub(x,Q(20)),Q(4)))]]),
  ln:(x,p,r)=>'20 + ¼('+qs(x)+' − 40) = '+r});
/* fixed-ease: the ratio of spending moves as the price ratio to the power 1 − σ */
nl('28·econ4.ratio',{cite:'the fixed-ease technique',mk:()=>({s:pick([2,3])}),
  say:(p,x,nm)=>'a shopper’s worth has fixed ease σ = '+p.s+', and one good’s price is multiplied by '+nm+', the other’s held; give the factor by which the ratio of spending on it to spending on the other is multiplied',
  f:(x,p)=>x.p>0?G_r28econ4(qd(Q(1),qpow(x,p.s-1))):null,
  w:(x,p)=>W_r28econ4(qd(Q(1),qpow(x,p.s-1)),[['the ratio of the amounts is given, the power −σ',qd(Q(1),qpow(x,p.s))],['spending is taken to rise with the price, the power σ − 1',qpow(x,p.s-1)],['the shares are taken to hold, as at σ = 1',Q(1)]]),
  ln:(x,p,r)=>'('+qs(x)+')^(1 − '+p.s+') = '+r});
/* taste-behind: S₁₂ = ∂x₁/∂p₂ + x₂ ∂x₁/∂m for xᵢ = m p(i+1)/(pᵢP), at all prices 1: 2m/9 + m/9 */
nl('28·econ4.switch',{cite:'the taste-behind technique',mk:()=>({}),
  say:(p,x,nm)=>'demand formulas give x₁ = m p₂/(p₁P) and x₂ = m p₃/(p₂P), P = p₁ + p₂ + p₃; at all prices 1 and budget '+nm+', give the switch term S₁₂ = ∂x₁/∂p₂ + x₂ ∂x₁/∂m',
  f:x=>x.p>0?G_r28econ4(qd(x,Q(3))):null,
  w:x=>W_r28econ4(qd(x,Q(3)),[['the income part is left out',qm(x,Q(2,9))],['only the income part is kept',qd(x,Q(9))],['x₂ is added without ∂x₁/∂m',qm(x,Q(5,9))]]),
  ln:(x,p,r)=>'2 · '+qs(x)+'/9 + ('+qs(x)+'/3)(1/3) = '+r});
sd('28·econ4.figures','28·econ4','prices, budgets and rises',()=>pick([Q(2),Q(3),Q(4),Q(1,2),Q(60),Q(100),Q(200),Q(120),Q(9),Q(12),Q(6)]));
//@st
const SI_r28econ4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r28econ4=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r28econ4(v)&&v.p/v.q<=99999;
const V_r28econ4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r28econ4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const S_r28econ4=(a,b)=>qa(a,qn(b));
/* floor-first: dollars of budget to dollars spent on food, 20 + ¼(m − 40) */
const WF_r28econ4=(p,x)=>V_r28econ4(qa(Q(20),qd(S_r28econ4(x,Q(40)),Q(4))),[[qd(x,Q(4)),'the floors are forgotten, a quarter of the whole budget'],[qa(Q(20),qd(x,Q(4))),'the floors are not taken off the budget before the split'],[qd(S_r28econ4(x,Q(40)),Q(4)),'the food floor is not added back']]);
T('28·econ4.food','28·econ4','dollars','dollars','the floor-first technique',
  (q,c)=>{ const v=q.v; if(!(v.p>0)||v.p<=50*v.q) return null; return OK_r28econ4(qa(Q(20),qd(S_r28econ4(v,Q(40)),Q(4))))&&WF_r28econ4({},v).length===3?{}:null; },
  ()=>'that is a household’s budget, its worth ¼ ln(x − 20) + ¾ ln(y − 10) for food at 1 dollar a unit and heating at 2, so it buys the floors first, 40 dollars in all, and spends a quarter of what is left on more food: find its spending on food, in dollars',
  (p,x)=>qa(Q(20),qd(S_r28econ4(x,Q(40)),Q(4))),
  (p,x)=>WF_r28econ4(p,x));
/* give-back: dollars of budget to the give-back sum, m(√P − 1), half the budget on coffee */
const GB_r28econ4=[[Q(9,4),Q(3,2),'rises by half again'],[Q(9),Q(3),'rises ninefold'],[Q(16),Q(4),'rises sixteenfold'],[Q(25,4),Q(5,2),'rises to 25/4 of its price']];
const WG_r28econ4=(p,x)=>V_r28econ4(qm(x,S_r28econ4(p.r,Q(1))),[[qm(x,S_r28econ4(Q(1),qd(Q(1),p.r))),'the avoid sum is given, at the old prices'],[qm(qd(x,Q(2)),S_r28econ4(p.P,Q(1))),'the coffee bought before is charged the whole rise, as if no switch'],[qm(x,S_r28econ4(p.P,Q(1))),'the whole budget is charged the rise']]);
T('28·econ4.giveback','28·econ4','dollars','dollars','the give-back technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk(GB_r28econ4.filter(([P,r])=>OK_r28econ4(qm(q.v,S_r28econ4(r,Q(1))))&&WG_r28econ4({P,r},q.v).length===3)); return c?{P:c[0],r:c[1],t:c[2]}:null; },
  p=>'that is a week’s budget, half spent on coffee and half on everything else, worth ½ ln x + ½ ln y, and the price of coffee '+p.t+'; the least spending is 2eᵘ√(pₓp_y), so the sum that leaves the shopper as happy as before is the budget times (√('+qs(p.P)+') − 1): find that give-back sum in dollars',
  (p,x)=>qm(x,S_r28econ4(p.r,Q(1))),
  (p,x)=>WG_r28econ4(p,x));
/* give-back, the avoid sum: dollars of budget to m(1 − 1/√P) */
const AV_r28econ4=[[Q(4),Q(2),'doubles'],[Q(9),Q(3),'rises ninefold'],[Q(16),Q(4),'rises sixteenfold'],[Q(9,4),Q(3,2),'rises by half again'],[Q(25,4),Q(5,2),'rises to 25/4 of its price']];
const WA_r28econ4=(p,x)=>V_r28econ4(qm(x,S_r28econ4(Q(1),qd(Q(1),p.r))),[[qm(x,S_r28econ4(p.r,Q(1))),'the give-back sum is given, at the new prices'],[qm(x,S_r28econ4(Q(1),qd(Q(1),p.P))),'the square root is forgotten'],[qm(qd(x,qm(Q(2),p.P)),S_r28econ4(p.P,Q(1))),'the coffee bought after is charged the whole rise']]);
T('28·econ4.avoid','28·econ4','dollars','dollars','the give-back technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk(AV_r28econ4.filter(([P,r])=>OK_r28econ4(qm(q.v,S_r28econ4(Q(1),qd(Q(1),r))))&&WA_r28econ4({P,r},q.v).length===3)); return c?{P:c[0],r:c[1],t:c[2]}:null; },
  p=>'that is a week’s budget, half spent on coffee and half on everything else, worth ½ ln x + ½ ln y, and the price of coffee '+p.t+'; the sum that could be taken at the old prices to leave the shopper as unhappy as the rise does is the budget times (1 − 1/√('+qs(p.P)+')): find that avoid sum in dollars',
  (p,x)=>qm(x,S_r28econ4(Q(1),qd(Q(1),p.r))),
  (p,x)=>WA_r28econ4(p,x));
/* add-up: dollars moved between households to dollars more spent on food, m(b − a) */
const AU_r28econ4=[[Q(1,4),Q(1,2)],[Q(1,4),Q(3,4)],[Q(1,3),Q(1,2)],[Q(1,2),Q(3,4)],[Q(1,5),Q(1,2)]];
const WU_r28econ4=(p,x)=>V_r28econ4(qm(x,S_r28econ4(p.b,p.a)),[[qm(x,p.b),'only the household that gains the money is counted'],[qm(x,p.a),'the share of the household that loses it is used'],[qm(x,qd(S_r28econ4(p.b,p.a),Q(2))),'the gap in shares is halved, as if shared between the two']]);
T('28·econ4.shift','28·econ4','dollars','dollars','the add-up technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk(AU_r28econ4.filter(([a,b])=>OK_r28econ4(qm(q.v,S_r28econ4(b,a)))&&WU_r28econ4({a,b},q.v).length===3)); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is money moved from a household that spends '+qs(p.a)+' of each next dollar on food to one that spends '+qs(p.b)+' of it: find how much more the town spends on food, in dollars',
  (p,x)=>qm(x,S_r28econ4(p.b,p.a)),
  (p,x)=>WU_r28econ4(p,x));
//@src
S('28·econ4.s_budget','28·econ4','dollars','a week’s budget',()=>{ const n=pk([60,80,100,120,200,400]), w=pk(WHO); return {v:Q(n),story:w+' keeps a week’s shopping budget at '+AT()+': '+n+' dollars.'}; });

/* 10·econ3 Why Does a Small Yearly Rate Matter So Much? (economics, rung 10). Techniques: chain, per-trade, wealth-tax, slow-sector,
   settle-or-run. Numbers only from the page: six new members each, 6⁷ = 279,936 in round 7, 1 + 6 + … + 6⁷ = 335,923; a tax of 0.1%
   a purchase, 250 or 12 purchases a year; a 1% wealth tax on a 4% return is 25% of income; concerts 20 of every 100 spent, their price
   against goods about 2.10 times after thirty years, about a third of spending; c = (1 + r)/(1 + g), b* = d/(1 − c), r 3% against
   g 5% with d 2% settling near 105%. Other members per round, returns and rates are stated cases.
   The per-trade link gives the page's small-tax rule, τ times the trades, which the page says is close when that is small; the exact
   (1 − τ) to the 250th power is machine work. The slow-sector growth factor 1.025³⁰ is machine work too, so the link starts from it. */
//@nl
const W_r10econ3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)&&Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* chain: round n of a scheme where each member brings in k needs kⁿ new members */
nl('10·econ3.round',{cite:'the chain technique',mk:()=>({k:pick([2,3,6])}),
  say:(p,x,nm)=>'a scheme asks each member to bring in '+p.k+' new members, who each bring in '+p.k+' more; give how many new members round '+nm+' needs',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&Math.pow(p.k,n)<=999?Q(Math.pow(p.k,n)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r10econ3(Q(Math.pow(p.k,n)),[['the members are multiplied by the round, not raised to it',p.k*n],['the power is turned round',Math.pow(n,p.k)],['the rounds are counted from 0',Math.pow(p.k,n-1)],['one round too many is counted',Math.pow(p.k,n+1)],['the round is added to the members',p.k+n],['every round so far is counted',(Math.pow(p.k,n+1)-1)/(p.k-1)-1]]); },
  ln:(x,p,r)=>p.k+' to the power '+qs(x)+' = '+r});
/* chain: everyone through round n, the first member and every round: (kⁿ⁺¹ − 1)/(k − 1) */
nl('10·econ3.total',{cite:'the chain technique',mk:()=>({k:pick([2,3,6])}),
  say:(p,x,nm)=>'a scheme starts with one member, and each member brings in '+p.k+' new members a round; give how many have joined in all, the first included, by the end of round '+nm,
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&(Math.pow(p.k,n+1)-1)/(p.k-1)<=999?Q((Math.pow(p.k,n+1)-1)/(p.k-1)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r10econ3(Q((Math.pow(p.k,n+1)-1)/(p.k-1)),[['only the last round is counted',Math.pow(p.k,n)],['each round is taken to bring in '+p.k+' members',1+p.k*n],['the first member is left out',(Math.pow(p.k,n+1)-1)/(p.k-1)-1],['the next round is counted as well',(Math.pow(p.k,n+2)-1)/(p.k-1)]]); },
  ln:(x,p,r)=>'1 + '+p.k+' + … + '+p.k+' to the power '+qs(x)+' = ('+p.k+' to the power '+(wh(x)+1)+' − 1) ÷ '+(p.k-1)+' = '+r});
/* per-trade: a small tax a trade costs close to the tax times the trades in a year */
nl('10·econ3.trades',{cite:'the per-trade technique',mk:()=>({n:pick([4,12,24,52])}),
  say:(p,x,nm)=>'a tax takes '+nm+' percent of the value of every purchase, and a holder buys '+p.n+' times a year; give the yearly cost close enough when it is small, the tax times the trades, in percent',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qm(x,Q(p.n)); return qlt(v,Q(13))?v:null; },
  w:(x,p)=>W_r10econ3(qm(x,Q(p.n)),[['the tax of one purchase is taken as the yearly cost',x],['the tax is shared over the trades instead of charged on each',qd(x,Q(p.n))],['the trades are counted by the month',qm(x,Q(p.n,12))],['buying and selling are both counted as trades',qm(x,Q(2*p.n))],['the first trade is left untaxed',qm(x,Q(p.n-1))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.n+' = '+r});
/* slow-sector: the slow line's share of spending once its price against the fast line has grown F times, from s of every 100 */
nl('10·econ3.slow',{cite:'the slow-sector technique',mk:()=>({s:pick([20,10,25,50])}),
  say:(p,x,nm)=>'a city buys the same concerts and goods each year; concerts were '+p.s+' of every 100 it spent, and their price against goods has since grown '+nm+' times; give the concerts’ share of its spending now',
  f:(x,p)=>qlt(Q(1),x)&&qlt(x,Q(50))?qd(qm(x,Q(p.s)),qa(qm(x,Q(p.s)),Q(100-p.s))):null,
  w:(x,p)=>W_r10econ3(qd(qm(x,Q(p.s)),qa(qm(x,Q(p.s)),Q(100-p.s))),[['the share is left as it was',Q(p.s,100)],['the grown spending is put over the old 100',qlt(qm(x,Q(p.s)),Q(100))?qm(x,Q(p.s,100)):null],['the goods are left out of the bottom',Q(1)],['the old share is put over the grown spending',qd(Q(p.s),qa(qm(x,Q(p.s)),Q(100-p.s)))],['the concerts and goods are taken as equal at the start',qd(x,qa(x,Q(1)))],['the price rise is put on the goods instead',qd(Q(p.s),qa(Q(p.s),qm(x,Q(100-p.s))))]]),
  ln:(x,p,r)=>qs(x)+' · '+p.s+' ÷ ('+qs(x)+' · '+p.s+' + '+(100-p.s)+') = '+r});
sd('10·econ3.cases','10·econ3','rounds, tax rates and price factors',()=>pick([pick([2,3,4,5]),pick([Q(1,10),Q(1,5),Q(1,4),Q(1,2)]),pick([2,3,4,Q(21,10),Q(3,2)])]));
//@st
const V_r10econ3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.p>99999||v.q>12||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r10econ3=a=>a.p/a.q;
/* wealth-tax: a yearly tax on wealth, in percent, to the income tax that takes the same, t/r */
T('10·econ3.match','10·econ3','percent','percent','the wealth-tax technique',
  (q,c)=>{ if(!(q.v.p>0)||!(q.v.q>=1)||F_r10econ3(q.v)>10) return null; const r=pk([2,4,5,8,10].filter(r=>F_r10econ3(q.v)<r&&nice(qm(q.v,Q(100,r))))); return r?{r}:null; },
  p=>'that is a yearly tax on wealth, as a share of the wealth; the wealth earns '+p.r+'% a year, and a tax at rate t on wealth earning r takes the same as a tax at t over r on its income: find that income tax rate, in percent',
  (p,x)=>qm(x,Q(100,p.r)),
  (p,x)=>V_r10econ3(qm(x,Q(100,p.r)),[[x,'the wealth tax is taken as the same rate on income'],[qm(x,Q(p.r,100)),'the return is put over the tax'],[qa(x,Q(p.r)),'the tax and the return are added'],[qm(x,Q(p.r)),'the tax is multiplied by the return'],[qd(Q(100*p.r),x),'the return is put over the tax and made a percent']]));
/* settle-or-run: the share of output borrowed each year to the owing ratio it settles at, d/(1 − c) with c = (1 + r)/(1 + g) */
T('10·econ3.settle','10·econ3','percent','percent','the settle-or-run technique',
  (q,c)=>{ if(!(q.v.p>0)||!(q.v.q>=1)||F_r10econ3(q.v)>8) return null; const m=pk([[3,5],[2,4],[0,2],[1,3]].filter(([r,g])=>{ const v=qd(qm(q.v,Q(100+g)),Q(g-r)); return nice(v)&&F_r10econ3(v)<=400; })); return m?{r:m[0],g:m[1]}:null; },
  p=>'that is the share of a year’s output a state borrows each year for spending beyond taxes; what it owes grows '+p.r+'% a year in interest and what its country makes grows '+p.g+'%, so the owing ratio follows b next year = c b + d with c = '+(100+p.r)+'/'+(100+p.g)+', and settles where the rule leaves it fixed, d/(1 − c): find that owing ratio, in percent of a year’s output',
  (p,x)=>qd(qm(x,Q(100+p.g)),Q(p.g-p.r)),
  (p,x)=>V_r10econ3(qd(qm(x,Q(100+p.g)),Q(p.g-p.r)),[[qd(qm(x,Q(100)),Q(p.g-p.r)),'c is taken as one plus r less g, so the borrowing is put over g − r alone'],[qd(qm(x,Q(100+p.r)),Q(p.g-p.r)),'the interest factor is used on top in place of the growth factor'],[qm(x,Q(30)),'thirty years of borrowing are added up with no growth at all']]));
//@src
S('10·econ3.s_wealth','10·econ3','percent','a wealth tax',()=>{ const n=pk([1,2,3]), w=pk(WHO); return {v:Q(n),story:w+' reads a plan at '+AT()+' for a yearly tax on wealth of '+n+'%.'}; });
S('10·econ3.s_borrow','10·econ3','percent','a state’s yearly borrowing',()=>{ const n=pk([1,2,3,4]), w=pk(WHO); return {v:Q(n),story:w+' reads in a budget at '+AT()+' that a state borrows '+n+'% of its country’s yearly output each year beyond its taxes.'}; });

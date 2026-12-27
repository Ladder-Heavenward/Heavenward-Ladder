/* 9·econ4 What Does an Option Pay When It Expires? (economics, rung 9). Techniques: expiry, adding-payoffs, building, margin,
   convertible, taking-apart, degree-day, slice, grid. Money on the page has no unit; dollars is the web's unit for it. Numbers only
   from the page: rights at 50 (bought for 4 and 3); share at 50 with a right sold at 55 for 3; spread 50 and 60 for a net 3;
   straddle at 50 for 7; own part a half (gains a tenth become a fifth); call for cash when own part falls to a quarter; 20 shares a
   bond; a bond repaying 1,000 costs 850 today; heating degrees from 18; slices 0 to 5, 5 to 15, 15 up. Other strikes, fees,
   stretches, counts and slices are stated cases.
   No link: grid takes the worst of a whole table of losses at once, not one amount carried in. */
//@nl
const W_r09econ4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const mn_r09econ4=(a,b)=>qlt(a,b)?a:b, mx_r09econ4=(a,b)=>qlt(a,b)?b:a;
/* margin: buying with a loan multiplies the gain on one's own money by the holding over one's own part */
nl('9·econ4.lever',{cite:'the margin technique',mk:()=>pick([{h:Q(2),t:'half'},{h:Q(4),t:'a quarter'},{h:Q(3),t:'a third'},{h:Q(5,4),t:'four fifths'}]),
  say:(p,x,nm)=>'shares are bought with '+p.t+' of the money one’s own and the rest lent, and they rise '+nm+' in every 100; give the gain on one’s own money, in every 100',
  f:(x,p)=>qpos(x)&&qlt(x,Q(200))?qm(x,p.h):null,
  w:(x,p)=>W_r09econ4(qm(x,p.h),[['the loan is forgotten, so the gain is the shares’ gain',x],['the gain is divided by the stretch',qd(x,p.h)],['the stretch is added, not multiplied',qa(x,p.h)]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.h)+' = '+r});
/* building: a spread, a right to buy bought at a and one sold at b, steps 0, 1, 0, less the net price */
nl('9·econ4.spread',{cite:'the building technique',mk:()=>pick([{a:50,b:60,c:3},{a:40,b:50,c:4},{a:20,b:30,c:2},{a:100,b:120,c:5}]),
  say:(p,x,nm)=>'a right to buy at '+p.a+' is bought and a right to buy at '+p.b+' sold, for '+p.c+' net, and the share ends at '+nm+'; give the profit',
  f:(x,p)=>{ if(!qpos(x)||qlt(Q(300),x)) return null; const v=qsub(mn_r09econ4(mx_r09econ4(qsub(x,Q(p.a)),Q(0)),Q(p.b-p.a)),Q(p.c)); return qpos(v)?v:null; },
  w:(x,p)=>{ const g=mn_r09econ4(mx_r09econ4(qsub(x,Q(p.a)),Q(0)),Q(p.b-p.a)); return W_r09econ4(qsub(g,Q(p.c)),[['the net price is not taken off',g],['the right sold is forgotten, so the gain has no cap',qsub(qsub(x,Q(p.a)),Q(p.c))],['the net price is added',qa(g,Q(p.c))],['the gain is read from the upper price',qsub(qsub(x,Q(p.b)),Q(p.c))]]); },
  ln:(x,p,r)=>'min(max('+qs(x)+' − '+p.a+', 0), '+(p.b-p.a)+') − '+p.c+' = '+r});
/* building: a right to buy and a right to sell at k make |s − k|, less what both cost */
nl('9·econ4.straddle',{cite:'the building technique',mk:()=>pick([{k:50,c:7},{k:40,c:6},{k:100,c:12},{k:30,c:5}]),
  say:(p,x,nm)=>'a right to buy and a right to sell, both at '+p.k+', are bought for '+p.c+' together, and the share ends at '+nm+'; give the profit',
  f:(x,p)=>{ if(!qpos(x)||qlt(Q(300),x)) return null; const d=qlt(x,Q(p.k))?qsub(Q(p.k),x):qsub(x,Q(p.k)), v=qsub(d,Q(p.c)); return qpos(v)?v:null; },
  w:(x,p)=>{ const d=qlt(x,Q(p.k))?qsub(Q(p.k),x):qsub(x,Q(p.k)); return W_r09econ4(qsub(d,Q(p.c)),[['what the rights cost is not taken off',d],['only half the cost is taken off, as if one right were bought',qsub(d,Q(p.c,2))],['what the rights cost is added',qa(d,Q(p.c))]]); },
  ln:(x,p,r)=>'|'+qs(x)+' − '+p.k+'| − '+p.c+' = '+r});
/* slice: the middle slice takes the losses between its lower and upper points */
nl('9·econ4.slice',{cite:'the slice technique',mk:()=>pick([{a:5,b:10},{a:3,b:7},{a:10,b:20},{a:4,b:6}]),
  say:(p,x,nm)=>'a pool of loans loses '+nm+', and its middle slice takes the losses after the first '+p.a+', up to '+p.b+' more; give the middle slice’s loss',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(p.a),x)||qlt(Q(100),x)) return null; return mn_r09econ4(qsub(x,Q(p.a)),Q(p.b)); },
  w:(x,p)=>{ const r=mn_r09econ4(qsub(x,Q(p.a)),Q(p.b)); return W_r09econ4(r,[['the whole pool’s loss is given',x],['the bottom slice’s loss is given',Q(p.a)],['the cap is forgotten',qsub(x,Q(p.a))],['the top slice’s loss is given',qlt(Q(p.a+p.b),x)?qsub(x,Q(p.a+p.b)):null],['the slice’s size is given',Q(p.b)]]); },
  ln:(x,p,r)=>'min(max('+qs(x)+' − '+p.a+', 0), '+p.b+') = '+r});
/* adding-payoffs: a share held with a right to buy sold against it: capped above the right's price */
nl('9·econ4.covered',{cite:'the adding-payoffs technique',mk:()=>pick([{B:50,K:55,f:3},{B:40,K:45,f:2},{B:20,K:25,f:1},{B:60,K:70,f:4}]),
  say:(p,x,nm)=>'a share bought at '+p.B+' is held, and a right to buy it at '+p.K+' is sold for '+p.f+'; the share ends at '+nm+': give the profit',
  f:(x,p)=>{ if(!qpos(x)||qlt(Q(300),x)) return null; const v=qa(qsub(mn_r09econ4(x,Q(p.K)),Q(p.B)),Q(p.f)); return qpos(v)?v:null; },
  w:(x,p)=>W_r09econ4(qa(qsub(mn_r09econ4(x,Q(p.K)),Q(p.B)),Q(p.f)),[['the right sold is forgotten, so the gain has no cap',qa(qsub(x,Q(p.B)),Q(p.f))],['the fee is forgotten',qsub(mn_r09econ4(x,Q(p.K)),Q(p.B))],['the fee is paid, not received',qsub(qsub(mn_r09econ4(x,Q(p.K)),Q(p.B)),Q(p.f))],['the cap is read as the gain whatever the end',Q(p.K-p.B+p.f)]]),
  ln:(x,p,r)=>'min('+qs(x)+', '+p.K+') − '+p.B+' + '+p.f+' = '+r});
/* degree-day: a day's heating degrees are the greater of 0 and 18 less its mean temperature */
nl('9·econ4.hdd',{cite:'the degree-day technique',mk:()=>({}),
  say:(p,x,nm)=>'a winter day’s mean temperature is '+nm+' degrees; give its heating degrees, the greater of 0 and 18 less the mean',
  f:x=>{ const t=wh(x); return t&&t>=1&&t<=17?Q(18-t):null; },
  w:x=>{ const t=wh(x); return W_r09econ4(Q(18-t),[['the mean is added to 18',18+t],['the mean itself is counted',t],['the day is counted from 20, not 18',20-t],['the day is counted from 0, not 18',t>1?Q(t-1):null]]); },
  ln:(x,p,r)=>'max(0, 18 − '+qs(x)+') = '+r});
sd('9·econ4.prices','9·econ4','final prices, rises and losses',()=>pick([pick([30,40,45,55,58,62,70]),pick([2,5,8,10,12,15,20]),pick([3,6,8,10,12])]));
//@st
const V_r09econ4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999*v.q||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r09econ4=a=>a.p/a.q;
/* expiry: a share's final price to what a right to buy at k pays, max(0, s − k) */
T('9·econ4.call','9·econ4','dollars','dollars','the expiry technique',
  (q,c)=>{ const v=F_r09econ4(q.v); const k=pk([10,20,25,30,40,45,50,55,60,80,100].filter(k=>k<v&&k>=v/2)); return k?{k}:null; },
  p=>'that is a share’s price on the day a right to buy it at '+p.k+' expires, and the right pays the greater of 0 and the final price less '+p.k+': find what it pays, in dollars',
  (p,x)=>qa(x,Q(-p.k)),
  (p,x)=>V_r09econ4(qa(x,Q(-p.k)),[[x,'the price paid at expiry is forgotten'],[qa(x,Q(p.k)),'the right’s price is added'],[Q(p.k),'the right’s price is given as its payoff']]),{par:1});
/* expiry: a share's final price to what a right to sell at k pays, max(0, k − s) */
T('9·econ4.put','9·econ4','dollars','dollars','the expiry technique',
  (q,c)=>{ const v=F_r09econ4(q.v); const k=pk([10,20,25,30,40,45,50,55,60,80,100].filter(k=>k>v&&k<=2*v)); return k?{k,u:qn(q.v)}:null; },
  p=>'that is a share’s price on the day a right to sell it at '+p.k+' expires, and the right pays the greater of 0 and '+p.k+' less the final price: find what it pays, in dollars',
  (p,x)=>qa(Q(p.k),qn(x)),
  (p,x)=>V_r09econ4(qa(Q(p.k),qn(x)),[[x,'the final price is given'],[Q(p.k),'the right’s price is given'],[qa(Q(p.k),x),'the final price is added']]));
/* margin: the loan to the price below which the broker calls for cash */
T('9·econ4.call4cash','9·econ4','dollars','dollars','the margin technique',
  q=>{ const c=pk([[100,Q(1,4)],[100,Q(1,3)],[200,Q(1,4)],[50,Q(1,5)],[100,Q(1,2)]].filter(([n,m])=>nice(qd(q.v,qm(Q(n),qa(Q(1),qn(m))))))); return c?{n:c[0],m:c[1]}:null; },
  p=>'that is the broker’s loan toward '+p.n+' shares, and the broker requires one’s own part, the holding less the loan, to stay at least '+qs(p.m)+' of the holding: find the share price below which it calls for cash, in dollars',
  (p,x)=>qd(x,qm(Q(p.n),qa(Q(1),qn(p.m)))),
  (p,x)=>V_r09econ4(qd(x,qm(Q(p.n),qa(Q(1),qn(p.m)))),[[qd(x,Q(p.n)),'the required part is forgotten'],[qd(x,qm(Q(p.n),p.m)),'the loan is put over the required part, not the rest'],[qd(qm(x,qa(Q(1),qn(p.m))),Q(p.n)),'the loan is multiplied by the rest, not divided']]));
/* convertible: a share price to a bond's worth as shares, the count times the price */
T('9·econ4.convert','9·econ4','dollars','dollars','the convertible technique',
  q=>{ const c=pk([20,25,10,40].filter(c=>nice(qm(q.v,Q(c)))&&F_r09econ4(q.v)*c<=20000)); return c?{c}:null; },
  p=>'that is the price of a share, and a bond that repays 1,000 at the end may instead be turned into '+p.c+' of those shares: find its worth as shares, in dollars',
  (p,x)=>qm(x,Q(p.c)),
  (p,x)=>V_r09econ4(qm(x,Q(p.c)),[[qd(x,Q(p.c)),'the price is divided by the count'],[qa(x,Q(p.c)),'the count is added to the price'],[qa(qm(x,Q(p.c)),Q(1000)),'the repayment is added to the worth as shares']]));
/* taking-apart: a saver's note's price to the money left after the bond that repays it */
T('9·econ4.left','9·econ4','dollars','dollars','the taking-apart technique',
  q=>{ const b=pk([Q(17,20),Q(4,5),Q(9,10)].filter(b=>nice(qm(q.v,qa(Q(1),qn(b)))))); return b?{b}:null; },
  p=>'that is what a saver pays for a note promising the money back for sure plus a share of a rise; a bond that repays that money at the end costs '+qs(p.b)+' of it today: find the money left to buy rights, in dollars',
  (p,x)=>qm(x,qa(Q(1),qn(p.b))),
  (p,x)=>V_r09econ4(qm(x,qa(Q(1),qn(p.b))),[[qm(x,p.b),'the bond’s cost is given'],[x,'the whole price is taken to buy rights'],[qm(x,Q(1,2)),'the money is taken to split evenly between the bond and the rights']]));
//@src
S('9·econ4.s_close','9·econ4','dollars','a share at expiry',()=>{ const n=pk([35,40,45,55,62,70,90]), w=pk(WHO); return {v:Q(n),story:w+' reads a shipping share’s price at '+AT()+' on the day the rights on it expire: '+n+' dollars.'}; });
S('9·econ4.s_note','9·econ4','dollars','a saver’s note',()=>{ const n=pk([1000,2000,5000,10000]), w=pk(WHO); return {v:Q(n),story:w+' is offered a five-year note at a bank at '+AT()+' for '+n.toLocaleString('en-US')+' dollars.'}; });

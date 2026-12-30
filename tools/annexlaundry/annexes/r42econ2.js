/* 42·econ2 What Is the Best Plan When Every Resource Has a Price? (economics, rung 42). Techniques: peer-mix, two-year, fitted-edge,
   least-cost-system, stay-together, owner-price, cheapest-cover.
   Numbers from the page: peers (6, 2) and (2, 6) on one office each, C at (3, 3) scores 3/4; A made 2 when the best made 4, then 3 when
   the best made 5 (catching up 6/5); steady plant 336,000 a year a MW and 20 a MWh, quick plant 55,200 a MW and 100 a MWh, busiest
   2760 hours, busy price 120; van: any two firms 12, so the three at most 18; timber priced 2 and an hour 1; a claim paying 20 only at
   120 covered for 10. The page names no money; the stations count it in dollars, said as a case. Other peers and sizes are cases.
   Stations: the least-cost-system technique, from hours a megawatt runs to its yearly cost in thousand dollars, and from the hours of
   a busy block to the twin price of a megawatt hour in dollars. No new units.
   No link: the fitted-edge score is e to the power of a leftover, not exact. */
//@nl
const W_r42econ2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* peer-mix: peers (a, b) and (b, a) on one office each match (k, k) with a/(a+b) ... equal amounts k/(a+b), staff 2k/(a+b) */
nl('42·econ2.peer',{cite:'the peer-mix technique',mk:()=>{ const [a,b]=pick([[6,2],[5,3],[8,2],[4,2],[7,3],[9,3],[6,4]]); return {a,b}; },
  say:(p,x,nm)=>'two peers on one office each bring in '+p.a+' loans and '+p.b+' accounts, and '+p.b+' loans and '+p.a+' accounts; a third unit on one office brings in '+nm+' of each: give its score, the least share of an office an equal mix of the two peers needs to match it',
  f:(x,p)=>{ const k=wh(x); return k&&k>=1&&2*k<=p.a+p.b?Q(2*k,p.a+p.b):null; },
  w:(x,p)=>{ const k=wh(x); return k?W_r42econ2(Q(2*k,p.a+p.b),[['the office of only one peer in the mix is counted',Q(k,p.a+p.b)],['one peer alone is made to match both results',Q(k,p.b)],['only the loans are matched, by the stronger peer alone',Q(k,p.a)]]):[]; },
  ln:(x,p,r)=>'each peer in amount '+qs(x)+'/('+p.a+' + '+p.b+'), offices used 2 · '+qs(x)+'/'+(p.a+p.b)+' = '+r});
/* two-year: catching up = this year's score against this year's edge over last year's against last year's */
nl('42·econ2.catch',{cite:'the two-year technique',mk:()=>{ const [a,b1,b2]=pick([[2,4,5],[3,6,8],[2,5,6],[3,4,6],[1,3,4],[4,6,9]]); return {a,b1,b2}; },
  say:(p,x,nm)=>'with one input and one output, a unit made '+p.a+' sale'+(p.a===1?'':'s')+' an office last year when the best made '+p.b1+', and '+nm+' this year when the best made '+p.b2+'; give the catching-up part of its growth',
  f:(x,p)=>{ const s=wh(x); return s&&s>=1&&s<=p.b2?Q(s*p.b1,p.a*p.b2):null; },
  w:(x,p)=>{ const s=wh(x); return s?W_r42econ2(Q(s*p.b1,p.a*p.b2),[['the whole growth is taken as catching up',Q(s,p.a)],['the edge’s move is given instead',Q(p.b2,p.b1)],['this year’s score alone is given',Q(s,p.b2)],['the ratio is turned upside down',Q(p.a*p.b2,s*p.b1)]]):[]; },
  ln:(x,p,r)=>'('+qs(x)+'/'+p.b2+') ÷ ('+p.a+'/'+p.b1+') = '+r});
/* stay-together: three firms, any two cost c alone; adding the three pair limits counts each firm twice, so at most 3c/2 */
nl('42·econ2.walk',{cite:'the stay-together technique',mk:()=>({}),
  say:(p,x,nm)=>'three firms share a van, and any two of them could get one alone for '+nm+'; give the most the three together can be asked so that no pair walks out',
  f:x=>{ const c=wh(x); return c&&c>=2&&c<=600?Q(3*c,2):null; },
  w:x=>{ const c=wh(x); return c?W_r42econ2(Q(3*c,2),[['the three pair limits are added without halving',3*c],['one pair’s cost is taken for all three',c],['two pairs are taken to cover the three',2*c]]):[]; },
  ln:(x,p,r)=>'2(x₁ + x₂ + x₃) ≤ 3 · '+qs(x)+', so x₁ + x₂ + x₃ ≤ '+r});
/* owner-price: pay each owner the twin's prices times what they bring: timber 2, an hour 1 */
nl('42·econ2.owner',{cite:'the owner-price technique',mk:()=>({h:pick([0,2,3,4,6])}),
  say:(p,x,nm)=>'owners pool timber and workshop hours to make chairs and tables, and the twin prices a unit of timber at 2 and an hour at 1; an owner brings '+nm+' units of timber and '+p.h+' hour'+(p.h===1?'':'s')+': give the owner’s pay',
  f:(x,p)=>{ const t=wh(x); return t&&t>=1&&t<=300?Q(2*t+p.h):null; },
  w:(x,p)=>{ const t=wh(x); return t?W_r42econ2(Q(2*t+p.h),[['every unit brought is paid 1',t+p.h],['the two prices are swapped',t+2*p.h],['the hours are left out',2*t],['the pooled best is shared equally among three owners, 24 ÷ 3',8]]):[]; },
  ln:(x,p,r)=>'2 · '+qs(x)+' + 1 · '+p.h+' = '+r});
/* cheapest-cover: a claim paying c only if the share ends at 120 (from 100, or 100 or 80); outcome prices (1/2, 0, 1/2) give c/2 */
nl('42·econ2.cover',{cite:'the cheapest-cover technique',mk:()=>({}),
  say:(p,x,nm)=>'a share costs 100 today and will be worth 120, 100 or 80, and the bank pays nothing; a claim pays '+nm+' if it ends at 120 and nothing otherwise: give the cost of the cheapest holding that always covers it',
  f:x=>qpos(x)&&x.q<=6?qm(x,Q(1,2)):null,
  w:x=>W_r42econ2(qm(x,Q(1,2)),[['the three outcomes are taken as equally likely',qm(x,Q(1,3))],['the claim’s best payoff is taken',x],['a price inside the band, outcome prices (1/4, 1/2, 1/4), is taken as the cover',qm(x,Q(1,4))]]),
  ln:(x,p,r)=>'top outcome price ½: '+qs(x)+' · ½ = '+r});
sd('42·econ2.counts','42·econ2','results, payoffs and costs',()=>pick([pick([1,2,3,4]),pick([3,4,5,6]),pick([10,12,14,20]),pick([20,30,40,10])]));
//@st
const V_r42econ2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* least-cost-system: hours a year a megawatt runs to its yearly cost with the cheaper plant, in thousand dollars (steady 336 + h/50,
   quick 55.2 + h/10; equal at 3510 hours) */
T('42·econ2.cost','42·econ2','hours','thousand dollars','the least-cost-system technique',
  (q,c)=>{ const v=q.v; if(v.q!==1||v.p<1||v.p>8760) return null; const h=v.p; if(h>3510&&h%5) return null; return {h}; },
  p=>'that is how many hours a year one megawatt of a town’s power plant runs; a steady plant costs 336 thousand dollars a year for each megawatt and 20 dollars a megawatt hour, a quick plant 55.2 thousand dollars a megawatt and 100 dollars a megawatt hour, and the cheaper for those hours is built: find that megawatt’s yearly cost in thousand dollars',
  (p,x)=>p.h>3510?qa(Q(336),qm(x,Q(1,50))):qa(Q(276,5),qm(x,Q(1,10))),
  (p,x)=>{ const s=qa(Q(336),qm(x,Q(1,50))), k=qa(Q(276,5),qm(x,Q(1,10))), r=p.h>3510?s:k;
    return V_r42econ2(r,[[p.h>3510?k:s,'the other plant is built: '+(p.h>3510?'the plant cheapest to build, though it runs long hours':'the plant cheapest to run, though it runs few hours')],[p.h>3510?Q(336):Q(276,5),'the running cost is left out'],[p.h>3510?qm(x,Q(1,50)):qm(x,Q(1,10)),'the yearly cost of the megawatt is left out'],[qa(Q(336),Q(276,5)),'both plants are paid for']]); });
/* least-cost-system: the hours of the busiest block, met by the quick plant alone, to the twin's price of a megawatt hour there */
T('42·econ2.price','42·econ2','hours','dollars','the least-cost-system technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<200||qf(q.v)>8760) return null; const v=qa(Q(100),qd(Q(55200),q.v)); return nice(v)&&v.q===1?{}:null; },
  ()=>'that is how long the busiest block of a year lasts, and only a quick plant, costing 55,200 dollars a year a megawatt and 100 dollars a megawatt hour, runs for it alone; it pays its way when the twin price in the block is its running cost plus its yearly cost spread over those hours: find that price of a megawatt hour in dollars',
  (p,x)=>qa(Q(100),qd(Q(55200),x)),
  (p,x)=>V_r42econ2(qa(Q(100),qd(Q(55200),x)),[[qd(Q(55200),x),'the running cost is left out'],[Q(100),'the price is taken as the running cost alone'],[qa(Q(100),qd(Q(27600),x)),'the yearly cost is spread over twice the hours'],[qa(Q(20),qd(Q(55200),x)),'the steady plant’s running cost is used']]));
//@src
S('42·econ2.s_busy','42·econ2','hours','the busiest block of a year',()=>{ const n=pk([2760,1380,920,690,1104,4600]), w=pk(WHO); return {v:Q(n),story:w+' reads a town’s power demand for a year at '+AT()+': the busiest block lasts '+n.toLocaleString('en-US')+' hours.'}; });

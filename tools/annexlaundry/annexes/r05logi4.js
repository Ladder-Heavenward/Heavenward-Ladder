/* 5·logi4 What Does It Cost to Move It There? (logistics, rung 5: fractions allowed). Techniques: charged-weight, door-cost,
   trade-term, depot, allowed-cost, change-price. Numbers only from the page: size weight = volume ÷ 6000 (couriers 5000), boxes
   60 × 50 × 40 and 40 × 30 × 30 cm; duty 10% of the goods; 500 teapots, 20 broken; four towns 100 km apart, a depot 60 km from each,
   direct links n(n − 1)/2 against n spokes; price 40, margin 25%, allowed cost 30, five sixths of the estimate; overhead and profit
   15%, a day on site 150. Other boxes, distances, bills, margins and delays are stated cases. Money on the page has no currency, so
   costs stay in number links.
   No new units. No link: the trade-term technique reads where cost and risk pass off a table of eleven terms, words, not a step on
   an amount. */
//@nl
const W_r05logi4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* door-cost: the whole bill to the door over the units that arrive good */
nl('5·logi4.door',{cite:'the door-cost technique',mk:()=>pick([{n:12,b:2},{n:10,b:2},{n:6,b:1},{n:8,b:2},{n:5,b:1},{n:12,b:0}]),
  say:(p,x,nm)=>'goods and every charge to the door come to '+nm+' for '+p.n+' units bought, '+(p.b===0?'none':p.b)+' of them arriving broken; give the door cost of a unit',
  f:(x,p)=>qpos(x)&&x.p<=9999?qd(x,Q(p.n-p.b)):null,
  w:(x,p)=>W_r05logi4(qd(x,Q(p.n-p.b)),[['the bill is shared among the units bought',qd(x,Q(p.n))],['the bill is shared among the broken units',p.b?qd(x,Q(p.b)):null],['the bill is multiplied by the units',qm(x,Q(p.n-p.b))],['the units that arrive are put over the bill',qd(Q(p.n-p.b),x)]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+p.n+' − '+p.b+') = '+r});
/* door-cost: duty charged at a share of the goods' price */
nl('5·logi4.duty',{cite:'the door-cost technique',mk:()=>({d:pick([Q(1,10),Q(1,10),Q(1,5),Q(1,4)])}),
  say:(p,x,nm)=>'goods priced at '+nm+' pay duty at '+qs(p.d)+' of their price; give the duty',
  f:(x,p)=>qpos(x)&&x.p<=9999?qm(x,p.d):null,
  w:(x,p)=>W_r05logi4(qm(x,p.d),[['the price is divided by the share',qd(x,p.d)],['the goods and the duty are given together',qm(x,qa(Q(1),p.d))],['the price is taken as the duty',x],['the part left after duty is given',qm(x,qsub(Q(1),p.d))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.d)+' = '+r});
/* depot: links for direct runs, every pair once */
nl('5·logi4.links',{cite:'the depot technique',mk:()=>({}),
  say:(p,x,nm)=>'lorries run between '+nm+' towns, every pair of towns joined by its own direct run; give the links needed',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=40?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return W_r05logi4(Q(n*(n-1)/2),[['each pair is counted both ways',n*(n-1)],['the spokes to a depot are counted',n],['a depot in one of the towns is counted',n-1],['the towns are squared',n*n]]); },
  ln:(x,p,r)=>qs(x)+' × '+(wh(x)-1)+' ÷ 2 = '+r});
/* allowed-cost: the market price less the margin, a share of the price */
nl('5·logi4.allowed',{cite:'the allowed-cost technique',mk:()=>({m:pick([Q(1,4),Q(1,4),Q(1,5),Q(1,3)])}),
  say:(p,x,nm)=>'shops say a new product will sell at '+nm+', and the firm wants a margin of '+qs(p.m)+' of the price; give the allowed cost',
  f:(x,p)=>qpos(x)&&x.p<=9999?qm(x,qsub(Q(1),p.m)):null,
  w:(x,p)=>W_r05logi4(qm(x,qsub(Q(1),p.m)),[['the margin is given, not the cost',qm(x,p.m)],['the margin is added to the price',qm(x,qa(Q(1),p.m))],['the margin is taken on the cost, not the price',qd(x,qa(Q(1),p.m))],['the price is taken as the cost',x]]),
  ln:(x,p,r)=>qs(x)+' − '+qs(p.m)+' × '+qs(x)+' = '+r});
/* allowed-cost: a part's allowance, its estimate times allowed cost over estimate */
nl('5·logi4.split',{cite:'the allowed-cost technique',mk:()=>({r:pick([Q(5,6),Q(5,6),Q(3,4),Q(4,5)])}),
  say:(p,x,nm)=>'a part of a new product is estimated at '+nm+', and the allowed cost of the whole is '+qs(p.r)+' of the whole estimate, shared in proportion; give the part’s allowance',
  f:(x,p)=>qpos(x)&&x.p<=9999?qm(x,p.r):null,
  w:(x,p)=>W_r05logi4(qm(x,p.r),[['the estimate is divided by the share',qd(x,p.r)],['the cut is given, not the allowance',qm(x,qsub(Q(1),p.r))],['the estimate is kept',x]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.r)+' = '+r});
/* change-price: work added less taken out, plus overhead and profit on it, plus the days of delay */
nl('5·logi4.change',{cite:'the change-price technique',mk:()=>({o:pick([Q(3,20),Q(3,20),Q(1,10),Q(1,5)]),d:pick([1,2,3])}),
  say:(p,x,nm)=>'a change to a building job adds '+nm+' more work than it takes out, the contract allows '+qs(p.o)+' of that for overhead and profit, and it adds '+p.d+' day'+(p.d===1?'':'s')+' on site at 150 a day; give the change price',
  f:(x,p)=>qpos(x)&&x.p<=9999?qa(qm(x,qa(Q(1),p.o)),Q(150*p.d)):null,
  w:(x,p)=>W_r05logi4(qa(qm(x,qa(Q(1),p.o)),Q(150*p.d)),[['the overhead and profit are left out',qa(x,Q(150*p.d))],['the delay is left out',qm(x,qa(Q(1),p.o))],['the overhead and profit are put on the delay too',qm(qa(x,Q(150*p.d)),qa(Q(1),p.o))],['only the overhead and profit and the delay are given',qa(qm(x,p.o),Q(150*p.d))]]),
  ln:(x,p,r)=>qs(x)+' + '+qs(p.o)+' × '+qs(x)+' + '+p.d+' × 150 = '+r});
sd('5·logi4.counts','5·logi4','bills, prices and towns',()=>pick([pick([4,5,6,20]),pick([40,60,100,120,240]),pick([6,12,36,9,10]),pick([200,400,600,800])]));
//@st
const V_r05logi4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* charged-weight: a box's volume to its size weight, over the carrier's fixed number */
T('5·logi4.size','5·logi4','cubic centimetres','kilograms','the charged-weight technique',
  q=>{ const c=pk([[6000,'an air carrier'],[6000,'an air carrier'],[5000,'a courier']].filter(c=>qf(q.v)>=500&&qf(q.v)<=99999&&nice(qd(q.v,Q(c[0]))))); return c?{k:c[0],s:c[1]}:null; },
  p=>'that is the volume of a box sent by '+p.s+', which counts '+p.k+' cubic centimetres as one kilogram: find the box’s size weight, in kilograms',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r05logi4(qd(x,Q(p.k)),[[qd(x,Q(1000)),'a litre is taken as a kilogram, as for water'],[qd(x,Q(p.k===6000?5000:6000)),'the other carrier’s number is used'],[qd(x,Q(p.k/10)),'a nought is dropped from the carrier’s number']]));
/* depot: the road between any two towns to the lorry kilometres a day of direct runs, out and back */
T('5·logi4.direct','5·logi4','kilometres','truck kilometres','the depot technique',
  q=>{ const n=pk([3,4,4,5].filter(n=>qf(q.v)<=2000&&nice(qm(q.v,Q(n*(n-1)))))); return n?{n}:null; },
  p=>'that is the road between any two of '+p.n+' towns, every pair joined by its own lorry running out and back once a day: find the lorry kilometres a day, in truck kilometres',
  (p,x)=>qm(x,Q(p.n*(p.n-1))),
  (p,x)=>V_r05logi4(qm(x,Q(p.n*(p.n-1))),[[qm(x,Q(p.n*(p.n-1)/2)),'each run is counted one way only'],[qm(x,Q(2*p.n)),'a spoke is counted for each town'],[qm(x,Q(2*p.n*(p.n-1))),'each pair is counted both ways as well as out and back']]));
/* depot: a town's distance from the depot to the lorry kilometres a day of the spokes, out and back */
T('5·logi4.spokes','5·logi4','kilometres','truck kilometres','the depot technique',
  q=>{ const n=pk([4,5,6,8].filter(n=>qf(q.v)<=2000&&nice(qm(q.v,Q(2*n))))); return n?{n}:null; },
  p=>'that is the road from each of '+p.n+' towns to a sorting depot in the middle, each town joined only to the depot by one lorry running there and back once a day: find the lorry kilometres a day, in truck kilometres',
  (p,x)=>qm(x,Q(2*p.n)),
  (p,x)=>V_r05logi4(qm(x,Q(2*p.n)),[[qm(x,Q(p.n)),'each spoke is counted one way only'],[qm(x,Q(p.n*(p.n-1))),'direct runs between every pair are counted'],[qm(x,Q(2*(p.n-1))),'the depot is taken to stand in one of the towns']]));
//@src
S('5·logi4.s_box','5·logi4','cubic centimetres','a box to send by air',()=>{ const d=pk([[40,30,30],[50,40,30],[30,30,30],[60,30,30],[50,40,40]]), v=d[0]*d[1]*d[2], w=pk(WHO); return {v:Q(v),story:w+' measures a box to send by air at '+AT()+': '+d.join(' cm by ')+' cm, which is '+v.toLocaleString('en-US')+' cubic centimetres.'}; });
S('5·logi4.s_road','5·logi4','kilometres','the road between towns',()=>{ const n=pk([40,50,60,80,100,120]), w=pk(WHO); return {v:Q(n),story:w+' plans lorry runs at '+AT()+' and measures the road between two towns: '+n+' kilometres.'}; });

/* 22·logi3 When Should the Old Lorry Be Replaced? (planning and project management). Techniques: level-cost, cheapest-life,
   endless-chain, one-more-year, fund-floor, repeat-part. Numbers only from the page: a lorry of 90,000 dollars, resale falling by a
   fifth a year, upkeep 4000 growing by a quarter, money at 5 in a hundred; the table of owning, running and level yearly cost for
   lives of 3 to 10 years (least at 7); 0.05 of an endless chain's worth is its level yearly cost; one more year = resale × 1.05 −
   resale a year later + the year's upkeep; the kept-up amount, cost × age/life (17 of 25, 5 of 8, 5 of 20), fund at 3 in a hundred.
   Made-up cases, said as cases: other upkeep amounts, and a chain whose next lorry counted back one life is a stated fraction of
   itself, so the endless sum stays exact.
   No link: level-cost and fund-floor need the factor i ÷ (1 − (1 + i)⁻ⁿ), which at the page's rates has no small exact value;
   repeat-part's (1 + i)ᴸ − 1 likewise. The cheapest life is a Read Graph kind on the page's own table. */
//@nl
const W_r22logi3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* cheapest-life: upkeep growing by a quarter a year, year k = first year × (5/4)ᵏ⁻¹ */
nl('22·logi3.climb',{cite:'the cheapest-life technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a lorry’s upkeep is '+nm+' thousand dollars in its first year and grows by a quarter each year; give the upkeep in year '+p.k+', in thousands of dollars',
  f:(x,p)=>qpos(x)?qm(x,qpow(Q(5,4),p.k-1)):null,
  w:(x,p)=>W_r22logi3(qm(x,qpow(Q(5,4),p.k-1)),[['a quarter of the first year is added each year, not a quarter of the year before',qm(x,Q(3+p.k,4))],['one growth too many is counted',qm(x,qpow(Q(5,4),p.k))],['the quarter is taken off, not added',qm(x,qpow(Q(3,4),p.k-1))],['the growth is counted once only',qm(x,Q(5,4))]]),
  ln:(x,p,r)=>qs(x)+' × (5/4)'+(p.k===2?'':'²')+' = '+r});
/* cheapest-life: resale falling by a fifth a year, after n years price × (4/5)ⁿ */
nl('22·logi3.resale',{cite:'the cheapest-life technique',mk:()=>({n:pick([1,2,3])}),
  say:(p,x,nm)=>'a new lorry costs '+nm+' thousand dollars and its resale value falls by a fifth each year; give what it would fetch after '+p.n+(p.n===1?' year':' years')+', in thousands of dollars',
  f:(x,p)=>qpos(x)?qm(x,qpow(Q(4,5),p.n)):null,
  w:(x,p)=>W_r22logi3(qm(x,qpow(Q(4,5),p.n)),[['a fifth of the price is taken off each year',qpos(Q(5-p.n,5))?qm(x,Q(5-p.n,5)):null],['the fifth is kept, not the four fifths',qm(x,qpow(Q(1,5),p.n))],['one year too few is counted',qm(x,qpow(Q(4,5),p.n-1))],['one year too many is counted',qm(x,qpow(Q(4,5),p.n+1))]]),
  ln:(x,p,r)=>qs(x)+' × (4/5)'+(p.n===1?'':p.n===2?'²':'³')+' = '+r});
sd('22·logi3.amounts','22·logi3','prices and upkeep in thousands of dollars',()=>pick([pick([4,8,12,16,20,32,40]),pick([25,50,75,90,100,125,250])]));
//@st
const V_r22logi3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* endless-chain: the worth now of an endless chain to the level payment for ever, × i */
T('22·logi3.forever','22·logi3','dollars','dollars a year','the endless-chain technique',
  q=>{ const i=pk([Q(1,20),Q(3,100),Q(1,25),Q(1,10)].filter(i=>nice(qm(q.v,i))&&nice(qm(q.v,qd(i,qa(Q(1),i)))))); return i?{i}:null; },
  p=>'that is the worth now of an endless chain of lorries, one replacing the last at the end of each life for ever, and money earns '+(p.i.p*100/p.i.q)+' in a hundred a year: find the level payment at the end of each year for ever with the same worth, which is the level yearly cost of one life, in dollars a year',
  (p,x)=>qm(x,p.i),
  (p,x)=>V_r22logi3(qm(x,p.i),[[qm(x,qd(p.i,qa(Q(1),p.i))),'the payment is counted down a year as if paid at the start'],[qm(x,qa(Q(1),p.i)),'the worth grown by a year is taken as the payment'],[qd(x,Q(p.i.q/p.i.p>=20?30:20)),'the worth is spread over a lorry’s years as if no interest were earned'],[qm(x,qm(p.i,Q(2))),'the rate is counted twice']]));
/* endless-chain: one life's cost at its start to the whole chain's worth now, C/(1 − f) */
T('22·logi3.chain','22·logi3','dollars','dollars','the endless-chain technique',
  (q,c)=>{ const f=pk([Q(1,2),Q(2,3),Q(3,4),Q(3,5)].filter(f=>nice(qd(q.v,qa(Q(1),qn(f)))))); return f?{f}:null; },
  p=>'that is the worth now, at its start, of everything one lorry costs over its life; a fresh lorry like it starts each life for ever, and counted back one life a sum shrinks to '+qs(p.f)+' of itself: find the worth now of the whole endless chain, in dollars',
  (p,x)=>qd(x,qa(Q(1),qn(p.f))),
  (p,x)=>V_r22logi3(qd(x,qa(Q(1),qn(p.f))),[[qm(x,qa(Q(1),p.f)),'only two lorries are counted'],[qd(x,p.f),'the sum is divided by the shrink, not one less it'],[qm(x,qd(p.f,qa(Q(1),qn(p.f)))),'the first lorry is left out'],[x,'a single lorry’s worth is compared, as if one life were all']]));
/* one-more-year: resale now to the cost of keeping a year more, resale × 1.05 − resale × 0.8 + the year's upkeep; added, not walked back */
T('22·logi3.keep','22·logi3','dollars','dollars','the one-more-year technique',
  (q,c)=>{ if(!nice(qm(q.v,Q(1,4)))||qf(q.v)>60000) return null; const U=pk([1000,2000,3000,4000,5000,6000]); return {U}; },
  p=>'that is what an old lorry would fetch if sold now; kept a year more it would fetch 4/5 of that at the year’s end, money earns 5 in a hundred a year, and the year’s upkeep is '+p.U.toLocaleString('en-US')+' dollars: find the cost of one more year, in dollars',
  (p,x)=>qa(qm(x,Q(1,4)),Q(p.U)),
  (p,x)=>V_r22logi3(qa(qm(x,Q(1,4)),Q(p.U)),[[Q(p.U),'only the upkeep is counted, the resale lost left out'],[qm(x,Q(1,4)),'the upkeep is left out'],[qa(qm(x,Q(1,5)),Q(p.U)),'the year’s interest on the resale is left out'],[qa(qm(x,Q(21,20)),Q(p.U)),'the resale at the year’s end is left out'],[qa(x,Q(p.U)),'what the lorry would fetch now is counted as spent']]),{par:1});
/* repeat-part's kept-up amount: a part's cost to the amount kept up, cost × age ÷ life */
T('22·logi3.keptup','22·logi3','dollars','dollars','the repeat-part technique',
  q=>{ const c=pk([[17,25],[5,8],[5,20],[3,10],[2,5],[6,12],[10,15]].filter(([a,L])=>nice(qm(q.v,Q(a,L))))); return c?{a:c[0],L:c[1]}:null; },
  p=>'that is the cost of one part of a block of flats, a part '+p.a+' years into a life of '+p.L+' years; a repair fund counts each part as kept up in proportion to its age over its life: find the part’s kept-up amount, in dollars',
  (p,x)=>qm(x,Q(p.a,p.L)),
  (p,x)=>V_r22logi3(qm(x,Q(p.a,p.L)),[[qm(x,Q(p.L-p.a,p.L)),'the years left are used, not the years gone'],[qd(x,Q(p.L)),'one year’s share is taken'],[x,'the whole cost is taken as kept up'],[qm(x,Q(p.L,p.a)),'the life is put over the age']]));
//@src
S('22·logi3.s_lorry','22·logi3','dollars','what an old lorry would fetch',()=>{ const n=pk([12000,20000,24000,29000,36000,40000]), w=pk(WHO); return {v:Q(n),story:w+' asks a dealer at '+AT()+' what a five-year-old lorry would fetch: '+n.toLocaleString('en-US')+' dollars.'}; });
S('22·logi3.s_roof','22·logi3','dollars','a roof for a block of flats',()=>{ const n=pk([40000,50000,60000,80000]), w=pk(WHO); return {v:Q(n),story:w+' is quoted at '+AT()+' for a new roof on a block of flats: '+n.toLocaleString('en-US')+' dollars.'}; });
//@rg
/* cheapest-life: the page's table of owning, running and level yearly cost against the life chosen, in thousands of dollars */
K({id:'22·logi3.life',step:'22·logi3',title:'the cheapest life of a lorry',make(){
  const L=[3,5,6,7,8,10], own=[18.432,15.451,14.263,13.236,12.344,10.887], run=[5.047,6.426,7.276,8.257,9.389,12.219], tot=[23.479,21.877,21.539,21.492,21.733,23.106];
  const k=pk(['least','most','cross']), yr=n=>n+' years';
  const right=k==='least'?yr(7):k==='most'?yr(3):yr(10);
  const o=four(right,(k==='least'?[3,5,10]:k==='most'?[6,7,8,5]:[3,5,6,7,8]).map(yr)); if(!o) return null; /* lives whose costs sit too close to read apart are left out of the options */
  const ask=k==='least'?'The top curve is the level yearly cost of a lorry for each life it is kept. Which life on the chart costs least a year?'
    :k==='most'?'The top curve is the level yearly cost of a lorry for each life it is kept. Which life on the chart costs most a year?'
    :'The falling curve is the yearly cost of owning and the rising one the yearly cost of running. At which life on the chart is running first dearer than owning?';
  return card(this,{ix:k,fig:plot({x:[2,11],y:[0,25],sx:1,sy:5,xl:'life kept, years',yl:'thousand dollars a year',parts:[{t:'line',pts:L.map((l,i)=>[l,tot[i]])},{t:'line',pts:L.map((l,i)=>[l,own[i]])},{t:'line',pts:L.map((l,i)=>[l,run[i]])},{t:'dots',pts:L.map((l,i)=>[l,tot[i]])},{t:'text',at:[8.6,24],s:'level yearly cost'},{t:'text',at:[8.6,9.2],s:'owning'},{t:'text',at:[3.4,4],s:'running'}]},'the yearly costs of owning, running and both, against the life a lorry is kept'),
    ask,right,opts:o,
    why:'Cheapest-life technique: owning gets cheaper with every year the price is spread over and running gets dearer, so their sum, the level yearly cost, falls and then rises. '+(k==='least'?'Its least is at 7 years, about 21,500 dollars a year; 6 and 8 years are within about 1 in a hundred, so the bottom is flat.':k==='most'?'Of the lives offered, 3 years is dearest, about 23,500 dollars a year; 10 years comes close, at about 23,100.':'Running stays below owning up to 8 years and passes it only at 10 years, about 12,200 against 10,900 dollars a year.')}); }});

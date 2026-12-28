/* 17·econ What Do Growth Rates Say About Towns and Countries? (economics, rung 17). Techniques: share, sources, threshold,
   log-income, along-and-shift. Numbers only from the page: town share 0.4, town growth 3 and rural 1 in a hundred a year, the whole
   0.4 × 3 + 0.6 × 1, the share's growth (1 − s)(g_U − g_R) = 1.2; growth 200 to 260 thousand, 30 births less deaths, 18 moves,
   12 by the boundary; water marks 1,700, 1,000 and 500 cubic metres a person a year, each halving of the mark one doubling time;
   incomes 1,000 to 16,000 dollars, y ≈ 64 + 4.3 (j − 2), 4.3 years a doubling; country C 60 to 71 years, along 4.3, shift 6.7.
   Other shares, rates, gains and doubling times are made-up cases.
   The log-income technique is linked by number only: years of life on the fitted line, 55.4 + 4.3 j, are whole only at 4,000
   dollars, so a station from dollars would end walks on tenths.
   No link: a yearly growth rate from a span, ln 1.3 over 10, and the years to a mark from a rate k, ln of a ratio over k, are not
   exact; the years to a mark are linked through the doubling time instead. */
//@nl
const W_r17econ=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const L2_r17econ=x=>{ const n=wh(x); if(!(n>=2)) return null; let j=0, m=n; while(m%2===0){ m/=2; j++; } return m===1?j:null; };
const G_r17econ=[[3,1],[4,2],[5,1],[2,1],[6,2],[4,1]];
/* share: the whole grows at the share-weighted mean of the parts' growth rates */
nl('17·econ.whole',{cite:'the share technique',mk:()=>{ const g=pick(G_r17econ); return {u:g[0],r:g[1]}; },
  say:(p,x,nm)=>'a region’s towns hold a share '+nm+' of its people; the town population grows by '+p.u+' in a hundred a year and the rural by '+p.r+'; give the growth rate of the whole, in hundredths a year',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1))?qa(qm(x,Q(p.u)),qm(qsub(Q(1),x),Q(p.r))):null,
  w:(x,p)=>W_r17econ(qa(qm(x,Q(p.u)),qm(qsub(Q(1),x),Q(p.r))),[['the two rates are averaged plainly',Q(p.u+p.r,2)],['the rural part is left out',qm(x,Q(p.u))],['the shares are swapped',qa(qm(qsub(Q(1),x),Q(p.u)),qm(x,Q(p.r)))],['the two rates are added',p.u+p.r]]),
  ln:(x,p,r)=>qs(x)+' × '+p.u+' + (1 − '+qs(x)+') × '+p.r+' = '+r});
/* share: the share's own growth rate, the share left outside times the gap */
nl('17·econ.sharerate',{cite:'the share technique',mk:()=>{ const g=pick(G_r17econ); return {u:g[0],r:g[1]}; },
  say:(p,x,nm)=>'a region’s towns hold a share '+nm+' of its people; the town population grows by '+p.u+' in a hundred a year and the rural by '+p.r+'; give the growth rate of the town share itself, in hundredths of it a year',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1))?qm(qsub(Q(1),x),Q(p.u-p.r)):null,
  w:(x,p)=>W_r17econ(qm(qsub(Q(1),x),Q(p.u-p.r)),[['the factor of the share left outside is forgotten',p.u-p.r],['the share inside is used, not the share outside',qm(x,Q(p.u-p.r))],['the town growth rate is taken for the share’s',p.u]]),
  ln:(x,p,r)=>'(1 − '+qs(x)+') × ('+p.u+' − '+p.r+') = '+r});
/* sources: the part of a town's growth taken from the rural count, all but births less deaths */
nl('17·econ.fromland',{cite:'the sources technique',mk:()=>({b:pick([10,20,30,40,50])}),
  say:(p,x,nm)=>'a town grew by '+nm+' thousand people over ten years, '+p.b+' thousand of them births less deaths; give how many thousand came from the rural count, by moves and by a new boundary',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.b&&n<=500?Q(n-p.b):null; },
  w:(x,p)=>W_r17econ(Q(x.p-p.b),[['all the growth is taken to come from the land',x],['the births less deaths are given',p.b],['the births are added, not taken off',x.p+p.b]]),
  ln:(x,p,r)=>qs(x)+' − '+p.b+' = '+r});
/* log-income: 4.3 years for each doubling of income */
nl('17·econ.doublings',{cite:'the log-income technique',mk:()=>({}),
  say:(p,x,nm)=>'on the fitted line, years of life rise 4.3 for each doubling of income; a country’s income is multiplied by '+nm+': give the years gained along the line',
  f:x=>{ const j=L2_r17econ(x); return j&&j<=8?Q(43*j,10):null; },
  w:x=>{ const j=L2_r17econ(x); return W_r17econ(Q(43*j,10),[['the factor is used, not its doublings',Q(43*x.p,10)],['one doubling is counted whatever the factor',Q(43,10)],['each step of the factor above one is taken as a doubling',Q(43*(x.p-1),10)],['one doubling too many is counted',Q(43*(j+1),10)]]); },
  ln:(x,p,r)=>'log₂ '+qs(x)+' = '+L2_r17econ(x)+' doublings, × 4.3 = '+r});
/* along-and-shift: the shift part, the gain less 4.3 a doubling along the old line */
nl('17·econ.shift',{cite:'the along-and-shift technique',mk:()=>({n:pick([1,2,3])}),
  say:(p,x,nm)=>'a country’s years of life rose by '+nm+' while its income '+(p.n===1?'doubled':p.n===2?'doubled twice':'doubled three times')+'; the old line gives 4.3 years a doubling: give the shift part of the gain, in years',
  f:(x,p)=>qpos(x)&&qlt(Q(43*p.n,10),x)&&qlt(x,Q(40))?qsub(x,Q(43*p.n,10)):null,
  w:(x,p)=>W_r17econ(qsub(x,Q(43*p.n,10)),[['the whole gain is put down to the line moving',x],['the along part is given',Q(43*p.n,10)],['the along part is added, not taken off',qa(x,Q(43*p.n,10))]]),
  ln:(x,p,r)=>qs(x)+' − 4.3 × '+p.n+' = '+r});
sd('17·econ.counts','17·econ','shares, growths, factors and gains',()=>pick([pick([Q(2,5),Q(1,4),Q(1,2),Q(3,5),Q(9,10),Q(1,5)]),pick([60,45,80,100,35]),pick([2,4,8,16]),pick([11,10,8,12,14])]));
//@st
const SI_r17econ=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17econ=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r17econ(v);
const V_r17econ=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17econ(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* threshold: years for a basin's people to double to the years until water per head falls to a mark, one doubling time a halving */
T('17·econ.mark','17·econ','years','years','the threshold technique',
  (q,c)=>{ if(qf(q.v)>80) return null; const k=pk([[2000,1000,'short',1],[2000,500,'very short',2],[4000,1000,'short',2],[4000,500,'very short',3],[3400,1700,'under stress',1],[6800,1700,'under stress',2],[8000,1000,'short',3],[8000,500,'very short',4]].filter(k=>OK_r17econ(qm(q.v,Q(k[3]))))); return k?{a:k[0],t:k[1],s:k[2],n:k[3]}:null; },
  p=>'that is the time a basin’s people take to double, its renewable water fixed; today each person has '+p.a.toLocaleString('en-US')+' cubic metres a year, and below '+p.t.toLocaleString('en-US')+' a place is '+p.s+': find the years until water per head falls to that mark',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>V_r17econ(qm(x,Q(p.n)),[[qm(x,Q(p.a/p.t)),'the ratio of the water per head to the mark is used, not its log'],[qm(x,Q(p.n+1)),'one doubling too many is counted'],[qd(x,Q(p.n)),'the doubling time is divided by the halvings'],[qm(x,Q(p.a/p.t-1)),'the water per head is taken to fall by the same amount each doubling time']]));
//@src
S('17·econ.s_double','17·econ','years','people doubling in a basin',()=>{ const n=pk([20,25,28,30,35,40]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' that the people in a river basin double every '+n+' years.'}; });

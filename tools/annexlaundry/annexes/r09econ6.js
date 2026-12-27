/* 9·econ6 Who Should Make What When Two Countries Trade? (economics, rung 9). Techniques: frontier, trade, one-person, household,
   share, price-ratio, input-growth, input-price, symmetry, ceiling-cut. Money on the page has no unit; dollars is the web's unit for
   it. Numbers only from the page: a loaf 2 hours (Sarah) or 1 (Randy), a jar 4; a jar costs Sarah 2 loaves, Randy 4; 2 fish an hour;
   food 10, cooking 40 minutes or an hour; coffee 2% of world exports; cars 6 out, 4 in; import prices 100 to 120; cloth 3
   worker-days and 1 acre, grain 1 and 3, 100 acres; grain at 4; tax 1.25; ceiling 25. Other wages, shares, rates and hours are
   stated cases.
   No link: the trade technique compares two makers' whole frontiers and mixes at once, not one amount carried in. */
//@nl
const W_r09econ6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* share: export lean, the good's share of a country's exports over its share of the world's */
nl('9·econ6.lean',{cite:'the share technique',mk:()=>({w:pick([2,4,5,10])}),
  say:(p,x,nm)=>'a good is '+nm+' in every 100 of a country’s exports and '+p.w+' in every 100 of the world’s; give the country’s export lean in it',
  f:(x,p)=>qpos(x)&&qlt(x,Q(101))?qd(x,Q(p.w)):null,
  w:(x,p)=>W_r09econ6(qd(x,Q(p.w)),[['the ratio is turned upside down',qd(Q(p.w),x)],['the two shares are taken apart, not divided',qlt(Q(p.w),x)?qsub(x,Q(p.w)):null],['the country’s share alone is given',x],['the shares are multiplied',qm(x,Q(p.w))]]),
  ln:(x,p,r)=>qs(x)+'/100 ÷ '+p.w+'/100 = '+r});
/* share: two-way score, 1 less the size of exports less imports over their sum */
nl('9·econ6.twoway',{cite:'the share technique',mk:()=>({e:pick([4,6,8,10,12])}),
  say:(p,x,nm)=>'a country exports '+p.e+' million of a good a year and imports '+nm+' million; give its two-way score in the good',
  f:(x,p)=>{ if(!qpos(x)||qe(x,Q(p.e))||qlt(Q(100),x)) return null; const g=qlt(x,Q(p.e))?qsub(Q(p.e),x):qsub(x,Q(p.e)), v=qsub(Q(1),qd(g,qa(x,Q(p.e)))); return v; },
  w:(x,p)=>{ const g=qlt(x,Q(p.e))?qsub(Q(p.e),x):qsub(x,Q(p.e)), s=qa(x,Q(p.e)); return W_r09econ6(qsub(Q(1),qd(g,s)),[['the 1 less is forgotten',qd(g,s)],['the gap is put over the exports alone',qlt(g,Q(p.e))?qsub(Q(1),qd(g,Q(p.e))):null],['imports over exports is given',qd(x,Q(p.e))]]); },
  ln:(x,p,r)=>'1 − |'+p.e+' − '+qs(x)+'| ÷ ('+p.e+' + '+qs(x)+') = '+r});
/* price-ratio: the export price index over the import price index, times 100 */
nl('9·econ6.terms',{cite:'the price-ratio technique',mk:()=>({m:pick([120,110,105,125,80,90])}),
  say:(p,x,nm)=>'a country’s export prices stand at '+nm+' on an index and its import prices at '+p.m+'; give its trade price ratio',
  f:(x,p)=>qpos(x)&&qlt(x,Q(400))?qd(qm(Q(100),x),Q(p.m)):null,
  w:(x,p)=>W_r09econ6(qd(qm(Q(100),x),Q(p.m)),[['the ratio is turned upside down',qd(Q(100*p.m),x)],['the 100 is forgotten',qd(x,Q(p.m))],['the import index is taken from the export index',qlt(Q(p.m),x)?qsub(x,Q(p.m)):null],['the two indexes are averaged',qd(qa(x,Q(p.m)),Q(2))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.m+' × 100 = '+r});
/* input-growth: workers W, land 100, cloth 3 and 1, grain 1 and 3: C = (3W − 100) ÷ 8 */
nl('9·econ6.growth',{cite:'the input-growth technique',mk:()=>({}),
  say:(p,x,nm)=>'a bale of cloth takes 3 worker-days and 1 acre, a sack of grain 1 worker-day and 3 acres; a country with '+nm+' worker-days and 100 acres uses them all: give the bales of cloth',
  f:x=>{ const n=wh(x); return n&&n>34&&n<300?Q(3*n-100,8):null; },
  w:x=>{ const n=wh(x); return W_r09econ6(Q(3*n-100,8),[['the grain is given',300-n>0?Q(300-n,8):null],['the workers are shared out alone, as if cloth used no land',Q(n,3)],['the two recipes are added and the inputs shared evenly',Q(n+100,8)],['the land is forgotten in the subtraction',Q(3*n,8)]]); },
  ln:(x,p,r)=>'(3 × '+qs(x)+' − 100) ÷ 8 = '+r});
/* input-price: cloth's price P, grain 4: price is cost, wage w = (3P − 4) ÷ 8 */
nl('9·econ6.wage',{cite:'the input-price technique',mk:()=>({}),
  say:(p,x,nm)=>'cloth takes 3 worker-days and 1 acre, grain 1 worker-day and 3 acres, grain sells for 4, cloth for '+nm+', and each price is what its recipe pays; give the wage for a worker-day',
  f:x=>qpos(x)&&qlt(Q(4,3),x)&&qlt(x,Q(12))?qd(qsub(qm(Q(3),x),Q(4)),Q(8)):null,
  w:x=>W_r09econ6(qd(qsub(qm(Q(3),x),Q(4)),Q(8)),[['the rent of an acre is given',qlt(x,Q(12))?qd(qsub(Q(12),x),Q(8)):null],['the price is shared over the 3 worker-days alone',qd(x,Q(3))],['the price is shared over all 4 inputs of the recipe',qd(x,Q(4))]]),
  ln:(x,p,r)=>'(3 × '+qs(x)+' − 4) ÷ 8 = '+r});
sd('9·econ6.counts','9·econ6','shares, indexes, worker-days and prices',()=>pick([pick([4,10,20,30]),pick([100,110,120,90]),pick([100,120,140,80]),pick([4,5,6,8])]));
//@st
SING['loaves']='loaf';
const V_r09econ6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999*v.q||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r09econ6=a=>a.p/a.q, t_r09econ6=t=>qm(t,Q(100));
/* frontier: hours a week to the most jam alone, at fixed hours a jar */
T('9·econ6.jars','9·econ6','hours','jars','the frontier technique',
  q=>{ const c=pk([[4,2],[4,1],[3,1],[2,1]].filter(([j])=>nice(qd(q.v,Q(j)))&&F_r09econ6(q.v)<=200)); return c?{j:c[0],l:c[1]}:null; },
  p=>'that is a maker’s week, and a jar of jam takes '+p.j+' hours and a loaf '+p.l+'; the frontier runs from the most of one good to the most of the other: find the most jars of jam made with no bread',
  (p,x)=>qd(x,Q(p.j)),
  (p,x)=>V_r09econ6(qd(x,Q(p.j)),[[qd(x,Q(p.l)),'the loaf’s hours are used'],[qm(x,Q(p.j)),'the hours are multiplied by the hours a jar'],[qd(x,Q(p.j+p.l)),'a jar and a loaf are taken as one unit of work']]));
/* frontier: jars to the loaves they cost, by the step of the line */
T('9·econ6.loaves','9·econ6','jars','loaves','the frontier technique',
  q=>{ const c=pk([[2,4],[4,1],[3,1]].filter(([j,l])=>nice(qm(q.v,Q(j,l))))); return c?{j:c[0],l:c[1]}:null; },
  p=>'that is the jam a maker chooses to make, and a jar takes '+p.j+' hours and a loaf '+p.l+'; the step of the frontier says each jar costs '+(qe(Q(p.j,p.l),Q(1,2))?'half a loaf':qs(Q(p.j,p.l))+' loaves')+' given up: find the loaves given up',
  (p,x)=>qm(x,Q(p.j,p.l)),
  (p,x)=>V_r09econ6(qm(x,Q(p.j,p.l)),[[qm(x,Q(p.l,p.j)),'the step is turned upside down'],[qm(x,Q(p.j)),'the jar’s hours are taken as loaves'],[x,'a jar is taken to cost one loaf']]));
/* frontier: loaves to the hours they take */
T('9·econ6.bake','9·econ6','loaves','hours','the frontier technique',
  q=>{ const h=pk([Q(1),Q(2),Q(1,2)].filter(h=>nice(qm(q.v,h))&&F_r09econ6(qm(q.v,h))<=500)); return h?{h}:null; },
  p=>'those are loaves a baker makes, at '+(qe(p.h,Q(1,2))?'half an hour':qe(p.h,Q(1))?'an hour':qs(p.h)+' hours')+' a loaf: find the hours they take',
  (p,x)=>qm(x,p.h),
  (p,x)=>V_r09econ6(qm(x,p.h),[[qd(x,p.h),'the loaves are divided by the hours a loaf'],[qm(x,Q(4)),'the jar’s 4 hours are used'],[qa(x,p.h),'the hours a loaf are added']]));
/* one-person: hours fished to fish, at a fixed catch an hour */
T('9·econ6.fish','9·econ6','hours','fish','the one-person technique',
  q=>{ const r=pk([2,3].filter(r=>nice(qm(q.v,Q(r)))&&F_r09econ6(q.v)<=2000)); return r?{r}:null; },
  p=>'that is the time a castaway alone on an island spends fishing over a stay, and each hour of fishing brings in '+p.r+' fish, so every hour rested is '+p.r+' fish not caught: find the catch, in fish',
  (p,x)=>qm(x,Q(p.r)),
  (p,x)=>V_r09econ6(qm(x,Q(p.r)),[[qd(x,Q(p.r)),'the hours are divided by the catch an hour'],[qa(x,Q(p.r)),'the catch an hour is added'],[qm(x,Q(2*p.r)),'each hour is counted as fish caught and again as fish given up by not resting']]));
/* household: hours a home good takes to its full cost, bought goods plus each hour priced at the wage it gives up */
T('9·econ6.full','9·econ6','hours','dollars','the household technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r09econ6(q.v)>40) return null; const w=pk([12,30,20,15].filter(w=>nice(qm(q.v,Q(w))))); return w?{w,f:pk([10,8,12,20])}:null; },
  p=>'that is the time a household member spends making a home good, such as a dinner, that also needs '+p.f+' dollars of bought goods; each hour is priced at the '+p.w+' dollars an hour the member could earn at work: find the good’s full cost, in dollars',
  (p,x)=>qa(Q(p.f),qm(x,Q(p.w))),
  (p,x)=>V_r09econ6(qa(Q(p.f),qm(x,Q(p.w))),[[Q(p.f),'the hours are taken as free'],[qm(x,Q(p.w)),'the bought goods are forgotten'],[qa(Q(p.f),qa(x,Q(p.w))),'the hours are added to the wage, not multiplied'],[qm(qa(x,Q(p.f)),Q(p.w)),'the bought goods are priced at the wage too']]),{par:1});
/* symmetry: a box of tea's world price to its home price under an import tax */
T('9·econ6.tax','9·econ6','dollars','dollars','the symmetry technique',
  q=>{ const t=pk([Q(1,4),Q(1,5),Q(1,10),Q(1,2)].filter(t=>nice(qm(q.v,qa(Q(1),t))))); return t?{t}:null; },
  p=>'that is the world price of an imported good, and the country taxes all its imports at '+qs(t_r09econ6(p.t))+'% of their price: find the good’s price at home, in dollars',
  (p,x)=>qm(x,qa(Q(1),p.t)),
  (p,x)=>V_r09econ6(qm(x,qa(Q(1),p.t)),[[qm(x,p.t),'the tax alone is given'],[qd(x,qa(Q(1),p.t)),'the price is divided by one plus the rate, as for what an exporter keeps'],[qa(x,qm(Q(100),p.t)),'the rate is added as dollars']]));
/* ceiling-cut: a tariff T to A·T ÷ (A + T) */
T('9·econ6.cut','9·econ6','percent','percent','the ceiling-cut technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r09econ6(q.v)>200) return null; const A=pk([25,10,20,50].filter(A=>nice(qd(qm(Q(A),q.v),qa(Q(A),q.v))))); return A?{A}:null; },
  p=>'that is an import tax, and two partners cut every tax T to '+p.A+' × T ÷ ('+p.A+' + T): find the new tax, in percent',
  (p,x)=>qd(qm(Q(p.A),x),qa(Q(p.A),x)),
  (p,x)=>V_r09econ6(qd(qm(Q(p.A),x),qa(Q(p.A),x)),[[qd(qm(Q(100),x),qa(Q(p.A),x)),'the share cut off, T ÷ ('+p.A+' + T), is given as a percent'],[Q(p.A),'the tax is taken to fall to the ceiling'],[qd(x,qa(Q(p.A),x)),'the tax is put over the sum without the ceiling on top']]));
//@src
S('9·econ6.s_jam','9·econ6','jars','a week’s jam',()=>{ const n=pk([4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' plans to make '+n+' jars of jam this week at '+AT()+'.'}; });
S('9·econ6.s_week','9·econ6','hours','a maker’s week',()=>{ const n=pk([20,24,36,40,48]), w=pk(WHO); return {v:Q(n),story:w+' has '+n+' hours a week for baking and jam at '+AT()+'.'}; });
S('9·econ6.s_tariff','9·econ6','percent','an import tax',()=>{ const n=pk([4,10,15,25,40,50]), w=pk(WHO); return {v:Q(n),story:w+' reads a schedule of import taxes at '+AT()+': one stands at '+n+'%.'}; });

/* 5·stat2 How Do You Count Births, Deaths and Moves? (statistics, rung 5). Techniques: base, gap, age-rate, age-table, density,
   move-out, sprawl, chances-between, staying. Numbers only from the page: rates per 1,000 over the right base (20 born dead in 4,000
   births is 5); growth = births less deaths per 1,000, each year adding the gap times the people over 1,000 (20 a year); age rates
   adding to 300, times a band of 5 years, over 1,000 gives 1.5 children per woman; support ratio per 100 aged 15 to 64 (38 to 62,
   about 61); people over land, all or farmable; move-out share half the sum of the gaps (100 to 50%); sprawl ¼ · 4/3 · 100 and
   ¼ · 4 · 200; openings over the chances between (100 over 200, 300 over 300); stay shares 4/5, 7/8, 9/10.
   District sizes and areas in the stations are made-up cases.
   No link: the age-table's diagonal is a way of reading a table, not a step from one amount to another (its rate is the base
   technique's division). Replacement (daughters per woman) multiplies by 0.49 and 0.98, shares the page only gives roughly. */
//@nl
const W_r05stat2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r05stat2=v=>v&&v.p>0&&v.p<=999&&v.q<=12;
/* base: a count of events over the group they could come from, per 1,000 */
nl('5·stat2.rate',{cite:'the base technique',mk:()=>({c:pick([['babies are born dead','births, alive or dead, the group a baby born dead can come from'],['babies die in their first year','live births, the group a first-year death can come from'],['people die','people living in the region']]),B:pick([2000,4000,5000,8000])}),
  say:(p,x,nm)=>'in one year '+nm+' '+p.c[0]+', counted against '+p.B.toLocaleString('en-US')+' '+p.c[1]+'; give the rate per 1,000',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1||n>=p.B) return null; const r=Q(n*1000,p.B); return OK_r05stat2(r)?r:null; },
  w:(x,p)=>W_r05stat2(Q(wh(x)*1000,p.B),[['the rate is taken per 100, not per 1,000',Q(wh(x)*100,p.B)],['the count itself is given as the rate',x],['the rate is taken per 10,000',Q(wh(x)*10000,p.B)],['the base is divided by the count',Q(p.B,wh(x)*1000)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.B.toLocaleString('en-US')+' · 1000 = '+r});
/* age-rate: the age rates, added, times the band width, over 1,000 */
nl('5·stat2.kids',{cite:'the age-rate technique',mk:()=>({b:pick([5,5,1])}),
  say:(p,x,nm)=>'a country’s births per 1,000 women in each '+(p.b===1?'one-year':p.b+'-year')+' band of age add to '+nm+'; give the children 100 women would have, each meeting every band’s rate in turn',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1) return null; const r=Q(n*p.b,10); return OK_r05stat2(r)?r:null; },
  w:(x,p)=>W_r05stat2(Q(wh(x)*p.b,10),[['the band width is left out',Q(wh(x),10)],['the answer is left per 1,000 women',Q(wh(x)*p.b)],['the sum is divided by the band width, not multiplied',Q(wh(x),10*p.b)],['the answer is given per woman',Q(wh(x)*p.b,1000)],['each band is taken as 10 years wide',p.b===10?null:Q(wh(x))],['the band width is added, not multiplied',Q(wh(x)+p.b,10)]]),
  ln:(x,p,r)=>qs(x)+' · '+p.b+' ÷ 1000 · 100 = '+r});
/* age-table: the support ratio, the young and the old per 100 of working age */
nl('5·stat2.support',{cite:'the age-table technique',mk:()=>({W:pick([40,50,60,75,80])}),
  say:(p,x,nm)=>'a row of a town’s table holds '+nm+' thousand people under 15 or over 64, and '+p.W+' thousand aged 15 to 64; give the support ratio, the young and old for every 100 of working age',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1) return null; const r=Q(n*100,p.W); return OK_r05stat2(r)?r:null; },
  w:(x,p)=>W_r05stat2(Q(wh(x)*100,p.W),[['the young and old are divided by everyone, not by the working ages',Q(wh(x)*100,p.W+wh(x))],['the ratio is turned upside down',Q(p.W*100,wh(x))],['the ratio is left per 1, not per 100',Q(wh(x),p.W)],['the young and old are taken from the working ages',p.W>wh(x)?Q((p.W-wh(x))*100,p.W):null]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.W+' · 100 = '+r});
/* move-out: half the sum of the gaps between the shares of people and of land */
nl('5·stat2.moveout',{cite:'the move-out technique',mk:()=>({}),
  say:(p,x,nm)=>'the gaps between each district’s share of people and its share of land, each the larger less the smaller, in percent, add to '+nm+'; give the move-out share, in percent',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=198?Q(n,2):null; },
  w:x=>W_r05stat2(Q(wh(x),2),[['the whole sum of the gaps is given, not half',x],['the sum is doubled',qm(x,Q(2))],['the half is taken off 100',100-wh(x)/2>0?Q(200-wh(x),2):null],['the sum is shared over four districts',Q(wh(x),4)]]),
  ln:(x,p,r)=>qs(x)+' ÷ 2 = '+r});
/* sprawl: the product of the share built, the scatter and the built land per resident */
nl('5·stat2.sprawl',{cite:'the sprawl technique',mk:()=>({s:pick([Q(1,4),Q(1,2),Q(1,8)]),c:pick([Q(4,3),Q(2),Q(4),Q(3)])}),
  say:(p,x,nm)=>'a town has built on '+qs(p.s)+' of its land, its built cells lie a mean '+qs(p.c)+' steps apart, and it has '+nm+' square metres of built land per resident; give its sprawl score',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(qm(p.s,p.c),x); return OK_r05stat2(r)?r:null; },
  w:(x,p)=>W_r05stat2(qm(qm(p.s,p.c),x),[['the scatter is left out',qm(p.s,x)],['the share built is left out',qm(p.c,x)],['the three are added, not multiplied',qa(qa(p.s,p.c),x)],['the land per resident is left out',qm(p.s,p.c)]]),
  ln:(x,p,r)=>qs(p.s)+' · '+qs(p.c)+' · '+qs(x)+' = '+r});
/* chances-between: a town's openings over the openings nearer home than it */
nl('5·stat2.pull',{cite:'the chances-between technique',mk:()=>({C:pick([100,200,300,400,600])}),
  say:(p,x,nm)=>'a town along the road has '+nm+' job openings, and '+p.C+' openings lie nearer the movers’ home than it, home’s own included; give its pull, its openings over the chances between',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1) return null; const r=Q(n,p.C); return OK_r05stat2(r)?r:null; },
  w:(x,p)=>W_r05stat2(Q(wh(x),p.C),[['the town’s own openings are counted among the chances between',Q(wh(x),p.C+wh(x))],['the ratio is turned upside down',Q(p.C,wh(x))],['the openings are taken as the pull',x],['home’s own openings are left out of the chances between',p.C>100?Q(wh(x),p.C-100):null]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.C+' = '+r});
sd('5·stat2.counts','5·stat2','counts of events, rates, gaps and openings',()=>pick([pick([12,16,20,32,40,50]),pick([200,250,300,350,400,420]),pick([20,30,38,40,45,60]),pick([40,60,80,100,120]),pick([100,150,200,300])]));
//@st
const V_r05stat2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* gap: a year's growth adds the gap per 1,000 times the people over 1,000 */
T('5·stat2.grow','5·stat2','people','people','the gap technique',
  q=>{ const g=pk([2,5,10,20,25,50].filter(g=>{ const v=qm(q.v,Q(1000+g,1000)); return nice(v)&&qf(v)<=99999; })); return g?{g}:null; },
  p=>'that is the population of a region whose births run '+p.g+' per 1,000 above its deaths each year, with no one moving in or out; a year adds the gap times the people over 1,000: find the people a year later',
  (p,x)=>qm(x,Q(1000+p.g,1000)),
  (p,x)=>V_r05stat2(qm(x,Q(1000+p.g,1000)),[[qa(x,Q(p.g)),'the gap is added as people, not per 1,000'],[qm(x,Q(p.g,1000)),'only the year’s gain is given'],[qm(x,Q(1000-p.g,1000)),'the gap is taken off'],[qm(x,Q(100+p.g,100)),'the gap is read per 100']]));
/* staying: a year's stay share is one less the chance of moving on */
T('5·stat2.stay','5·stat2','people','people','the staying technique',
  q=>{ const m=pk([5,8,10,4].filter(m=>nice(qm(q.v,Q(m-1,m))))); return m?{m}:null; },
  p=>'those are the newcomers to a town in a given year of their stay, and 1 in '+p.m+' of them move on within that year: find how many are still there a year later',
  (p,x)=>qm(x,Q(p.m-1,p.m)),
  (p,x)=>V_r05stat2(qm(x,Q(p.m-1,p.m)),[[qd(x,Q(p.m)),'the movers are given, not the stayers'],[qm(x,Q(p.m-2,p.m)),'one too many in '+p.m+' is taken off'],[qm(x,Q(p.m,p.m+1)),'the stay share is read as '+p.m+' in '+(p.m+1)]]));
SING['people a square kilometre']='person a square kilometre';
/* density: a count over the area that matches the question */
T('5·stat2.dens','5·stat2','people','people a square kilometre','the density technique',
  q=>{ const c=pk([[200,50],[500,100],[800,200],[1000,250],[400,80],[250,50]].filter(([a,f])=>nice(qd(q.v,Q(a)))&&nice(qd(q.v,Q(f))))); if(!c) return null; return {a:c[0],f:c[1],farm:pk([0,1])}; },
  p=>'those are the people of a district with '+p.a+' km² of land, '+p.f+' km² of it fit to farm; for '+(p.farm?'the pressure on its food land, count them over the farmable land':'how crowded it is, count them over all its land')+': find the people a square kilometre',
  (p,x)=>qd(x,Q(p.farm?p.f:p.a)),
  (p,x)=>V_r05stat2(qd(x,Q(p.farm?p.f:p.a)),[[qd(x,Q(p.farm?p.a:p.f)),p.farm?'all the land is used, not the farmable land':'only the farmable land is used'],[qm(x,Q(p.farm?p.f:p.a)),'the people are multiplied by the area'],[qd(x,Q(p.a+p.f)),'the farmable land is added to all the land']]));
//@src
S('5·stat2.s_town','5·stat2','people','a district’s yearly report',()=>{ const n=pk([10000,12000,20000,25000,40000,50000,80000]), w=pk(WHO); return {v:Q(n),story:w+' reads a district’s yearly report at '+AT()+': '+n.toLocaleString('en-US')+' people live there.'}; });
S('5·stat2.s_new','5·stat2','people','newcomers to a town',()=>{ const n=pk([400,800,1000,1600,2000]), w=pk(WHO); return {v:Q(n),story:w+' counts the people who arrived in a town last year at '+AT()+': '+n.toLocaleString('en-US')+' newcomers.'}; });

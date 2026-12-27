/* 5·inde15 How Do You Draw and Score a Service? (industrial engineering, rung 5: fractions allowed). Techniques: lanes, fail-point,
   slips, gap-score, shelf-share, least-facings. Numbers only from the page: 60 minutes on site, 5 + 10 + 35 + 10, waiting 45 of 60,
   3/4, waiting for nothing 10/60, 1/6; 12 of 120 visits short of stock, 1/10, 3 of 120 seized, 1/40; gaps felt less expected, weights
   from 100 points shared among five dimensions (keeping promises 0.30, gap −1.2); 40 facings, sales 60, 45, 30, 15 of 150, shares
   2/5, 3/10, 1/5, 1/10, facings 16, 12, 8, 4; margins 0.10, 0.20, 0.40, 0.20; 6 bottles a row, least facings 10, 8, 5, 3.
   Other times, visits, points and coolers are stated cases.
   No link: the lanes technique draws the service in five lanes and three lines, and the slips technique names which of five
   differences is open; both work on steps and judgements, not on amounts. */
//@nl
const W_r05inde15=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* fail-point: the share of visits that hit a fail point */
nl('5·inde15.fail',{cite:'the fail-point technique',mk:()=>({k:pick([3,6,12,15,20,24])}),
  say:(p,x,nm)=>'of '+nm+' visits to a service in a week, '+p.k+' hit the same fail point; give the share of visits that hit it',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k?Q(p.k,n):null; },
  w:(x,p)=>{ const n=wh(x), r=Q(p.k,n); return W_r05inde15(r,[['the visits are put over the fails',Q(n,p.k)],['the visits that went well are counted',Q(n-p.k,n)],['the fails are put over the visits that went well',Q(p.k,n-p.k)]]); },
  ln:(x,p,r)=>p.k+'/'+qs(x)+' = '+r});
/* gap-score: a dimension's points out of 100 make its weight, and the weight times its shortfall is its weighted shortfall */
nl('5·inde15.weight',{cite:'the gap-score technique',mk:()=>pick([{g:Q(6,5),t:'1.2'},{g:Q(2,5),t:'0.4'},{g:Q(1,2),t:'0.5'},{g:Q(1),t:'1'},{g:Q(2),t:'2'}]),
  say:(p,x,nm)=>'customers give a dimension of a service '+nm+' of their 100 points, and its felt mark falls '+p.t+' short of its expected mark; give the size of its weighted shortfall, weight times gap',
  f:(x,p)=>{ const n=wh(x); return n&&n<100?qm(Q(n,100),p.g):null; },
  w:(x,p)=>{ const n=wh(x), r=qm(Q(n,100),p.g); return W_r05inde15(r,[['the gap is not weighted',p.g],['the points are not turned into a share of 100',qm(Q(n),p.g)],['the weight is added to the gap',qa(Q(n,100),p.g)],['the weight alone is given',Q(n,100)]]); },
  ln:(x,p,r)=>qs(x)+'/100 × '+p.t+' = '+r});
/* shelf-share: a product's facings, the facings times its share of sales or of margin */
nl('5·inde15.facings',{cite:'the shelf-share technique',mk:()=>pick([{s:60,u:150},{s:45,u:150},{s:30,u:150},{s:15,u:150},{s:12,u:30}]),
  say:(p,x,nm)=>'a cooler has '+nm+' facings, shared by sales; one drink sells '+p.s+' of the '+p.u+' bottles sold a day; give its facings',
  f:(x,p)=>{ const n=wh(x); if(!n||n<4) return null; const r=Q(n*p.s,p.u); return r.q===1&&r.p>=1?r:null; },
  w:(x,p)=>{ const n=wh(x), r=Q(n*p.s,p.u); return W_r05inde15(r,[['the share is left as a share, not multiplied by the facings',Q(p.s,p.u)],['the facings are shared equally among four drinks',Q(n,4)],['the bottles sold are taken as facings',p.s],['the drink’s share is taken off the facings',n-r.p]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.s+'/'+p.u+' = '+r});
/* shelf-share: the margin a day, the bottles sold times what is kept on each */
nl('5·inde15.margin',{cite:'the shelf-share technique',mk:()=>pick([{m:Q(1,10),t:'0.10'},{m:Q(1,5),t:'0.20'},{m:Q(2,5),t:'0.40'}]),
  say:(p,x,nm)=>'a shop sells '+nm+' bottles of one drink a day and keeps '+p.t+' on each; give the margin it earns a day',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2?qm(Q(n),p.m):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05inde15(qm(Q(n),p.m),[['the bottles are given, not the margin',n],['the bottles are divided by the margin',qd(Q(n),p.m)],['the margin is taken as a whole unit a bottle, the point slipped',qm(Q(n),qm(p.m,Q(10)))]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.t+' = '+r});
/* least-facings: the sales between fills over the bottles a facing holds, rounded up */
nl('5·inde15.least',{cite:'the least-facings technique',mk:()=>({k:pick([6,6,4,5,8])}),
  say:(p,x,nm)=>'a drink sells '+nm+' bottles between two fills of the cooler, and each facing’s row holds '+p.k+' bottles; give its least facings, the fewest that will not run empty before the next fill',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k?Q(Math.ceil(n/p.k)):null; },
  w:(x,p)=>{ const n=wh(x), r=Math.ceil(n/p.k); return W_r05inde15(Q(r),[['the count is rounded down, so the rows run empty',Math.floor(n/p.k)],['each facing is taken to hold one bottle',n],['the bottles are multiplied by the row',n*p.k],['one facing is added after rounding up, as spare',r+1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+', rounded up = '+r});
sd('5·inde15.counts','5·inde15','visits, facings, points and bottles sold',()=>pick([pick([60,120,90,240]),pick([20,30,40,50,60]),pick([10,15,20,25,30]),pick([15,30,45,60,50])]));
//@st
const V_r05inde15=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* fail-point: minutes a customer waits during a visit to the share of the visit spent waiting, in percent */
T('5·inde15.wait','5·inde15','minutes','percent','the fail-point technique',
  q=>{ if(!(q.v.p>0)) return null; const t=pk([60,60,45,90,30,120].filter(t=>qf(q.v)<t&&nice(qm(q.v,Q(100,t))))); return t?{t}:null; },
  p=>'that is how long a customer waits during a visit of '+p.t+' minutes on site, timed step by step along the service drawing: find the share of the visit spent waiting, in percent',
  (p,x)=>qm(x,Q(100,p.t)),
  (p,x)=>V_r05inde15(qm(x,Q(100,p.t)),[[qd(x,Q(p.t)),'the share is not turned into percent'],[qm(Q(100),qd(Q(p.t),x)),'the visit is put over the wait'],[qm(Q(p.t*x.q-x.p,x.q),Q(100,p.t)),'the time not spent waiting is given']]));
//@src
S('5·inde15.s_wait','5·inde15','minutes','a wait timed on a visit',()=>{ const n=pk([10,15,20,30,45]), w=pk(WHO); return {v:Q(n),story:w+' times a customer through a visit for a car service at '+AT()+': '+n+' minutes of it are spent waiting.'}; });

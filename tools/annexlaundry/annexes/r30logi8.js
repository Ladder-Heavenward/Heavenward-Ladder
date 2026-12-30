/* 30·logi8 How Should a Contract Split the Risk? (logistics, rung 30). Techniques: own-margin, buy-back, promise-sizing, match-right.
   Numbers from the page: a calendar printed for 2, sold to the shop for 6 and in the shop for 10; buyers equally likely 0 to 99, so the
   shop stocks 40 and the pair 80; buy-back b = p(w − c)/(p − c), 5 at w = 6 and 6.25 at w = 7; the shop's share (p − w)/(p − c) of the
   pair's 316; a promise to buy sized by 0.4 · 50,000 Q ÷ 1.05² ≥ 2,000,000, so 111 trucks; chance 0.2, a richer margin of 100,000.
   Money amounts are said as thousand dollars (the page names no currency); other prices and demand counts are made-up cases.
   No link: the match-right technique compares a rival's average gain case by case, half its margin less its bid cost, which goes below
   0 for most bids and so gives no positive amount to hand on; the revenue-share route gives the same share as the buy-back station. */
//@nl
const W_r30logi8=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* own-margin: buyers equally likely 0 to N − 1; the shop stocks while P(D ≥ y) ≥ w/p, so y = N(p − w)/p */
nl('30·logi8.stock',{cite:'the own-margin technique',mk:()=>pick([{N:100,p:10,c:2},{N:100,p:10,c:3},{N:60,p:12,c:2},{N:120,p:12,c:4},{N:50,p:10,c:2}]),
  say:(p,x,nm)=>'a shop buys an item for '+nm+' from a maker whose cost is '+p.c+', sells it for '+p.p+', and an item left over is worth nothing; its buyers are equally likely to number any of 0 to '+(p.N-1)+': give how many the shop stocks by its own stop ratio, the price it paid over the selling price',
  f:(x,p)=>{ const w=wh(x); return w!==null&&w>p.c&&w<p.p?Q(p.N*(p.p-w),p.p):null; },
  w:(x,p)=>{ const w=wh(x); return W_r30logi8(Q(p.N*(p.p-w),p.p),[['the pair’s stop ratio, the maker’s cost over the price, is used',Q(p.N*(p.p-p.c),p.p)],['the stop ratio is read the wrong way up',Q(p.N*w,p.p)],['the average demand is stocked',Q(p.N,2)],['the margin is taken over the price paid',Q(p.N*(p.p-w),w)]]); },
  ln:(x,p,r)=>'stock while (N − y)/N ≥ w/p: y = '+p.N+' × ('+p.p+' − '+qs(x)+') ÷ '+p.p+' = '+r});
/* buy-back: b = p(w − c)/(p − c) gives the shop the pair's stop ratio */
nl('30·logi8.back',{cite:'the buy-back technique',mk:()=>pick([{p:10,c:2},{p:12,c:4},{p:12,c:2},{p:9,c:3},{p:8,c:2}]),
  say:(p,x,nm)=>'a maker whose cost is '+p.c+' sells to a shop at '+nm+', and the shop sells at '+p.p+'; give the buy-back on each unsold item that gives the shop the pair’s stop ratio, p(w − c)/(p − c)',
  f:(x,p)=>{ const w=wh(x); if(w===null||w<=p.c||w>=p.p) return null; const r=Q(p.p*(w-p.c),p.p-p.c); return r.q<=12?r:null; },
  w:(x,p)=>{ const w=wh(x); return W_r30logi8(Q(p.p*(w-p.c),p.p-p.c),[['the full price paid is bought back, so leftovers cost the shop nothing',Q(w)],['only the maker’s margin is bought back',Q(w-p.c)],['the selling price and the cost are swapped in the share',Q(p.c*(w-p.c),p.p-p.c)],['the shop’s own margin is bought back',Q(p.p-w)]]); },
  ln:(x,p,r)=>'b = '+p.p+' × ('+qs(x)+' − '+p.c+') ÷ ('+p.p+' − '+p.c+') = '+r});
sd('30·logi8.prices','30·logi8','prices to the shop',()=>pick([3,4,5,6,7,8,9,10,11,6,7]));
//@st
const OK_r30logi8=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!nice(v)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-7; };
const V_r30logi8=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30logi8(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const UP_r30logi8=v=>Q(Math.ceil(v.p/v.q-1e-9));
/* buy-back: the pair's average takings to the shop's part, the share (p − w)/(p − c), whatever the spread of demand */
T('30·logi8.split','30·logi8','thousand dollars','thousand dollars','the buy-back technique',
  q=>{ const m=pk([[10,2,6],[10,2,7],[10,2,4],[12,4,8],[12,2,7],[9,3,5]].filter(([p,c,w])=>OK_r30logi8(qm(q.v,Q(p-w,p-c))))); return m?{p:m[0],c:m[1],w:m[2]}:null; },
  p=>'that is the average takings of a shop and a maker together, the maker’s cost '+p.c+' an item, the price to the shop '+p.w+' and the shop’s price '+p.p+', with the buy-back that gives the shop the pair’s stop ratio; the shop’s part of them is the share (p − w)/(p − c): find the shop’s part in thousand dollars',
  (p,x)=>qm(x,Q(p.p-p.w,p.p-p.c)),
  (p,x)=>V_r30logi8(qm(x,Q(p.p-p.w,p.p-p.c)),[[qm(x,Q(p.w-p.c,p.p-p.c)),'the maker’s share is given'],[qm(x,Q(p.p-p.w,p.p)),'the shop’s margin is put over the selling price'],[qm(x,Q(p.w,p.p)),'the price to the shop over the selling price is taken as the share'],[qm(x,Q(1,2)),'the takings are split evenly']]));
/* promise-sizing: development cost to the smallest promise, chance × margin × Q ÷ (1 + r)ⁿ ≥ cost */
T('30·logi8.promise','30·logi8','thousand dollars','trucks','the promise-sizing technique',
  (q,c)=>{ if(!(qf(q.v)>=100&&qf(q.v)<=20000)) return null;
    const m=pk([[Q(2,5),'0.4',50],[Q(1,5),'0.2',50],[Q(2,5),'0.4',100],[Q(1,2),'0.5',50],[Q(1,2),'0.5',25],[Q(2,5),'0.4',25]].map(([h,hs,g])=>[h,hs,g,pk([2,1])]).filter(([h,hs,g,n])=>{ const v=UP_r30logi8(qd(qm(q.v,n===2?Q(441,400):Q(21,20)),qm(h,Q(g)))); return v.p>=2&&v.p<=999; }));
    return m?{h:m[0],hs:m[1],g:m[2],n:m[3]}:null; },
  p=>'that is the cost of developing a quiet rubbish truck that does not yet exist; it succeeds with chance '+p.hs+', and a promise to buy pays '+p.g+' thousand dollars a truck over the cost of making it, paid in '+(p.n===2?'two years':'one year')+', money earning 5 in each 100 a year; the chance times the margin on the promise, brought back to today, must cover the cost: find the smallest promise in trucks',
  (p,x)=>UP_r30logi8(qd(qm(x,p.n===2?Q(441,400):Q(21,20)),qm(p.h,Q(p.g)))),
  (p,x)=>V_r30logi8(UP_r30logi8(qd(qm(x,p.n===2?Q(441,400):Q(21,20)),qm(p.h,Q(p.g)))),[[UP_r30logi8(qd(x,Q(p.g))),'the cost is divided by the margin alone, leaving out the chance and the wait'],[UP_r30logi8(qd(x,qm(p.h,Q(p.g)))),'the wait to be paid is left out'],[UP_r30logi8(qd(qm(x,p.n===2?Q(441,400):Q(21,20)),Q(p.g))),'the chance of failure is left out'],[UP_r30logi8(qd(qm(x,p.n===2?Q(21,20):Q(441,400)),qm(p.h,Q(p.g)))),'the wait is counted in the wrong number of years']]));
//@src
S('30·logi8.s_dev','30·logi8','thousand dollars','the cost of developing a new truck',()=>{ const n=pk([1000,1500,2000,2500,3000]), w=pk(WHO); return {v:Q(n),story:w+' prices the development of a truck quiet enough to work at night at '+AT()+': '+n.toLocaleString('en-US')+' thousand dollars.'}; });
S('30·logi8.s_take','30·logi8','thousand dollars','a season’s average takings',()=>{ const n=pk([160,240,316,320,400,480]), w=pk(WHO); return {v:Q(n),story:w+' works out the average takings of a printer and a shop over one season at '+AT()+': '+n+' thousand dollars.'}; });

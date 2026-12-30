/* 30·stat27 Which Bump Did It Come From? (statistics, rung 30). Techniques: guess-and-refit, many-fillings, even-gaps, least-chi,
   weighted-averages, best-multiplier. Numbers only from the page: eight fish, bells of width 2 cm, middles settling at 11 and 19;
   five fillings with averages 4.1 to 4.4 t a hectare, W = 0.040, B = 0.025, T = W + (1 + 1/5)B; bus waits 2, 4, 5, 7 and 9
   minutes, θ = 6 × 9 ÷ 5 = 10.8, not 9; snapdragons 40, 30, 30 in shares p², 2p(1 − p), (1 − p)², one cell left for the test
   after the total and the knob; counts of 5 an hour over 4 hours, spread λ/4, weight one over the spread.
   Teaching cases: spreads within and between in whole units, shares 1/2, 1/3 and 2/3 for the expected counts.
   Station: even-gaps (the longest of n waits, in minutes, to the even-gaps θ in minutes).
   Number links: many-fillings (fillings to the total spread), least-chi (cells to the cells counted; total count to an expected
   count), weighted-averages (hours counted to the weight of the count average).
   No link: guess-and-refit gives each fish its chance through e to a power (0.883, 0.325), not exact; best-multiplier works on
   lists of deliveries, with no single amount in and out. */
//@nl
const W_r30stat27=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* many-fillings: M fillings, average spread within W, spread between B: T = W + (1 + 1/M)B */
nl('30·stat27.fill',{cite:'the many-fillings technique',mk:()=>({a:pick([2,3,4,5,8]),b:pick([2,3,5,6,10])}),
  say:(p,x,nm)=>'an analysis is finished on each of '+nm+' filled tables; the spread of its answer averages '+p.a+' within the tables, and the answers spread '+p.b+' between them, in the same units; give the total spread, the spread within plus (1 + 1 ÷ fillings) times the spread between',
  f:(x,p)=>{ const m=wh(x); return m&&m>=2&&m<=12?Q(p.a*m+(m+1)*p.b,m):null; },
  w:(x,p)=>{ const m=wh(x); return W_r30stat27(Q(p.a*m+(m+1)*p.b,m),[['the 1 ÷ fillings is left off',p.a+p.b],['only the spread within is kept, as if one filling showed all the doubt',p.a],['the spread within is left out',Q((m+1)*p.b,m)],['the spread between is divided by the fillings, not raised',Q(p.a*m+p.b,m)]]); },
  ln:(x,p,r)=>p.a+' + (1 + 1/'+qs(x)+') × '+p.b+' = '+r});
/* least-chi: cells less one for the total and one for each knob */
nl('30·stat27.cells',{cite:'the least-chi technique',mk:()=>({k:pick([1,1,2])}),
  say:(p,x,nm)=>'counts fall in '+nm+' cells, and a model with '+(p.k===1?'one knob':'two knobs')+' is fitted by the least chi-squared; give the cells counted when the least value is read against the chi-squared line, one fewer for the total and one fewer for each knob',
  f:(x,p)=>{ const n=wh(x); return n&&n-1-p.k>=1&&n<=40?Q(n-1-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30stat27(Q(n-1-p.k),[['the knobs are not counted off',n-1],['the total is not counted off',n-p.k],['every cell is counted',n],['the knobs are counted off twice',n-1-2*p.k]]); },
  ln:(x,p,r)=>qs(x)+' − 1 − '+p.k+' = '+r});
/* least-chi: expected counts in the shares p², 2p(1 − p), (1 − p)² */
nl('30·stat27.expect',{cite:'the least-chi technique',mk:()=>Object.assign(pick([{s:Q(1,2),t:'½'},{s:Q(1,3),t:'⅓'},{s:Q(2,3),t:'⅔'}]),{c:pick([0,1,2])}),
  say:(p,x,nm)=>'a model puts '+nm+' flowers in three colours with shares p², 2p(1 − p) and (1 − p)², for one share p of a red-making form; at p = '+p.t+', give the expected count of '+['red, the p² cell','pink, the 2p(1 − p) cell','white, the (1 − p)² cell'][p.c],
  f:(x,p)=>{ const n=wh(x); if(!n||n<3) return null; const s=p.s, u=qsub(Q(1),s), sh=[qm(s,s),qm(Q(2),qm(s,u)),qm(u,u)][p.c]; return qm(x,sh); },
  w:(x,p)=>{ const s=p.s, u=qsub(Q(1),s), sh=[qm(s,s),qm(Q(2),qm(s,u)),qm(u,u)][p.c];
    return W_r30stat27(qm(x,sh),[['the share p is used, not squared',qm(x,p.c===2?u:s)],['the three colours are taken as equally likely',qd(x,Q(3))],['the 2 of the middle cell is '+(p.c===1?'left out':'put on this cell too'),qm(x,p.c===1?qm(s,u):qm(Q(2),sh))],['the red and white cells are swapped',p.c===1?null:qm(x,p.c===0?qm(u,u):qm(s,s))]]); },
  ln:(x,p,r)=>qs(x)+' × '+['p²','2p(1 − p)','(1 − p)²'][p.c]+' at p = '+p.t+' = '+r});
/* weighted-averages: a count average over t hours at rate λ has spread λ/t, so weight t/λ */
nl('30·stat27.weight',{cite:'the weighted-averages technique',mk:()=>({l:pick([3,4,5,6])}),
  say:(p,x,nm)=>'arrivals at a kiosk are counted over '+nm+' hours at a rough rate of '+p.l+' an hour, and the average count an hour has spread rate ÷ hours; give its weight when averages are pushed jointly toward zero, one over its spread',
  f:(x,p)=>{ const t=wh(x); return t&&t>=1&&t<=60?Q(t,p.l):null; },
  w:(x,p)=>{ const t=wh(x); return W_r30stat27(Q(t,p.l),[['the spread itself is used as the weight',Q(p.l,t)],['every average is weighted the same',1],['the hours are taken as the weight',t],['the spread is taken as rate ÷ hours squared',Q(t*t,p.l)]]); },
  ln:(x,p,r)=>'1 ÷ ('+p.l+' ÷ '+qs(x)+') = '+r});
sd('30·stat27.counts','30·stat27','fillings, cells, flowers and hours',()=>pick([pick([2,3,4,5,6,10]),pick([3,4,5,6,8]),pick([36,45,60,72,90,100,120]),pick([2,3,4,6,8,10,12])]));
//@st
const OK_r30stat27=v=>{ if(!v||!(v.p>0)||!nice(v)||!isFinite(v.p/v.q)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r30stat27=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!OK_r30stat27(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* even-gaps: the longest M of n waits spread evenly over 0 to θ: the n + 1 gaps are most even at θ = (n + 1)M ÷ n */
T('30·stat27.gaps','30·stat27','minutes','minutes','the even-gaps technique',
  q=>{ if(!(qf(q.v)>0&&qf(q.v)<=600)) return null; const n=pk([2,3,4,5,9,4,5].filter(n=>OK_r30stat27(qm(q.v,Q(n+1,n))))); return n?{n}:null; },
  p=>'that is the longest of '+p.n+' waits for a bus that comes every θ minutes, each wait spread evenly from 0 to θ; the even-gaps rule cuts the chance scale into '+(p.n+1)+' gaps at the sorted waits and makes their product greatest, at θ = '+(p.n+1)+' × longest ÷ '+p.n+': find θ in minutes',
  (p,x)=>qm(x,Q(p.n+1,p.n)),
  (p,x)=>V_r30stat27(qm(x,Q(p.n+1,p.n)),[[x,'the most likely setting, the longest wait itself, is given'],[p.n>1?qm(x,Q(p.n,p.n-1)):null,'only '+p.n+' gaps are counted, the one above the longest left out'],[qm(x,Q(p.n,p.n+1)),'the factor is turned upside down'],[qm(x,Q(2)),'the longest wait is doubled, as if it were the middle wait']]));
//@src
S('30·stat27.s_wait','30·stat27','minutes','the longest wait for a bus',()=>{ const n=pk([8,9,10,12,15,20]), w=pk(WHO); return {v:Q(n),story:w+' notes the waits for a bus at '+AT()+' over a week: the longest was '+n+' minutes.'}; });

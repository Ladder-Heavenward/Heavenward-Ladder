/* 9·inde How Quickly Does a New Line Reach Full Speed? (industrial engineering, rung 9). Techniques: flexible-cell, staged-proof,
   trial-run, ramp-up, lost-output. Numbers only from the page: rounds of 80 minutes with 30 cutting, rounded up to 3 pallets, 4 machines
   take 12; fault costs 1, 10, 100 at the works, on site and in production; 120 packs a minute, 72 hours, full-time share good over
   full-speed output (466,000 over 518,400, about 0.899), floors 85% and 99%; shortfalls 30,000 then 21,000, share 0.7, g_n = 30,000 ×
   0.7ⁿ counting the first week as week 0; lost output 30,000 × (1 − 0.7⁸) ÷ (1 − 0.7), never more than 30,000 ÷ (1 − 0.7).
   Other cells, rates, runs and shares are made-up cases; runs are kept short so counts stay under 100,000 (the card limit).
   No new units: hours, units and percent are the web's own. All techniques linked. */
//@nl
const W_r09inde=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* flexible-cell: pallets for the cell, round time over cutting time rounded up, times the machines */
nl('9·inde.pallets',{cite:'the flexible-cell technique',mk:()=>({c:pick([30,20,40,25]),m:pick([4,2,3,5,6])}),
  say:(p,x,nm)=>'in a flexible cell of '+p.m+' machines, a pallet’s round takes '+nm+' minutes, of which '+p.c+' are cutting; give the pallets the cell needs so no machine waits, before spares',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(p.c),x)||!qlt(x,Q(12*p.c))) return null; return Q(Math.ceil(x.p/(x.q*p.c))*p.m); },
  w:(x,p)=>{ const k=Math.ceil(x.p/(x.q*p.c)); return W_r09inde(Q(k*p.m),[['one pallet a machine is taken',p.m],['the ratio is rounded down, not up',Math.floor(x.p/(x.q*p.c))*p.m],['the pallets for one machine are given, not the cell',k],['the ratio is not rounded',qm(qd(x,Q(p.c)),Q(p.m))],['one pallet too many a machine is counted',(k+1)*p.m]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.c+', rounded up, × '+p.m+' = '+r});
/* staged-proof: a fault costs about ten times more to fix at each later stage */
nl('9·inde.stage',{cite:'the staged-proof technique',mk:()=>pick([{k:1,s:'on site, one stage later'},{k:2,s:'in production, two stages later'}]),
  say:(p,x,nm)=>'a fault in a new line would cost '+nm+' thousand dollars to fix at the builder’s works; by the rule of ten, give the rough cost, in thousand dollars, to fix it '+p.s,
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qm(x,Q(Math.pow(10,p.k))); return v.p<=999&&v.q<=12?v:null; },
  w:(x,p)=>W_r09inde(qm(x,Q(Math.pow(10,p.k))),[['the cost is taken to be the same at every stage',x],['the tens are added for each stage, not multiplied',qm(x,Q(10*p.k))],['one stage too many is counted',qm(x,Q(Math.pow(10,p.k+1)))],['one stage too few is counted',p.k===2?qm(x,Q(10)):null],['ten is added to the cost',qa(x,Q(10*p.k))]]),
  ln:(x,p,r)=>qs(x)+' × '+Math.pow(10,p.k)+' = '+r});
/* ramp-up: the shortfall in week n is the first times the share to the power n, the first week counted as week 0 */
nl('9·inde.gap',{cite:'the ramp-up technique',mk:()=>{ const b=pick([[Q(7,10),'seven tenths'],[Q(1,2),'a half'],[Q(2,3),'two thirds'],[Q(3,4),'three quarters'],[Q(4,5),'four fifths']]); return {b:b[0],t:b[1],n:pick([1,2,3])}; },
  say:(p,x,nm)=>'a new line’s shortfall to rated output is '+nm+' thousand cases in its first week, counted as week 0, and each week it shrinks to '+p.t+' of the last; give the shortfall in week '+p.n+', in thousand cases',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qm(x,qpow(p.b,p.n)); return v.q<=12&&v.p<=999?v:null; },
  w:(x,p)=>{ const d=qm(x,qa(Q(1),qn(p.b))); return W_r09inde(qm(x,qpow(p.b,p.n)),[['the gap is taken to fall by the same amount each week',qa(x,qn(qm(d,Q(p.n))))],['the first week is counted as week 1',qm(x,qpow(p.b,p.n-1))],['the share closed each week is used in place of the share left',qm(x,qpow(qa(Q(1),qn(p.b)),p.n))],['one week too many is counted',qm(x,qpow(p.b,p.n+1))]]); },
  ln:(x,p,r)=>qs(x)+' × '+qs(p.b)+(p.n>1?'^'+p.n:'')+' = '+r});
/* ramp-up: the share fixed by two readings, the second shortfall over the first */
nl('9·inde.share',{cite:'the ramp-up technique',mk:()=>({F:pick([30,20,40,50,60,100,120,200])}),
  say:(p,x,nm)=>'a new line falls short of rated output by '+p.F+' thousand cases in its first week and by '+nm+' thousand in its second; give the share each week’s shortfall is of the last',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(p.F))) return null; const v=qd(x,Q(p.F)); return v.q<=12?v:null; },
  w:(x,p)=>W_r09inde(qd(x,Q(p.F)),[['the share is turned upside down',qd(Q(p.F),x)],['the drop in thousands of cases is given',qa(Q(p.F),qn(x))],['the share closed in a week is given, not the share left',qa(Q(1),qn(qd(x,Q(p.F))))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.F+' = '+r});
/* lost-output: the shortfalls of n weeks added, a ratio sum */
nl('9·inde.lost',{cite:'the lost-output technique',mk:()=>{ const b=pick([[Q(1,2),'a half'],[Q(2,3),'two thirds'],[Q(1,3),'a third']]); return {b:b[0],t:b[1],n:pick([2,3,4])}; },
  say:(p,x,nm)=>'a new line’s first-week shortfall is '+nm+' thousand cases, and each week’s is '+p.t+' of the last; give the output lost over the first '+p.n+' weeks, in thousand cases',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qd(qm(x,qa(Q(1),qn(qpow(p.b,p.n)))),qa(Q(1),qn(p.b))); return v.q<=12&&v.p<=999?v:null; },
  w:(x,p)=>W_r09inde(qd(qm(x,qa(Q(1),qn(qpow(p.b,p.n)))),qa(Q(1),qn(p.b))),[['the first gap is multiplied by the weeks',qm(x,Q(p.n))],['the ceiling for all weeks is given',qd(x,qa(Q(1),qn(p.b)))],['one week too many is added',qd(qm(x,qa(Q(1),qn(qpow(p.b,p.n+1)))),qa(Q(1),qn(p.b)))],['the last week’s shortfall alone is given',qm(x,qpow(p.b,p.n-1))]]),
  ln:(x,p,r)=>qs(x)+' × (1 − '+qs(p.b)+'^'+p.n+') ÷ (1 − '+qs(p.b)+') = '+r});
/* lost-output: never more than the first shortfall over one less the share */
nl('9·inde.ceiling',{cite:'the lost-output technique',mk:()=>{ const b=pick([[Q(7,10),'seven tenths'],[Q(1,2),'a half'],[Q(2,3),'two thirds'],[Q(3,4),'three quarters'],[Q(4,5),'four fifths']]); return {b:b[0],t:b[1]}; },
  say:(p,x,nm)=>'a new line’s first-week shortfall is '+nm+' thousand cases, and each week’s is '+p.t+' of the last; give the most output the whole climb can lose, in thousand cases',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qd(x,qa(Q(1),qn(p.b))); return v.q<=12&&v.p<=999?v:null; },
  w:(x,p)=>W_r09inde(qd(x,qa(Q(1),qn(p.b))),[['the first gap is multiplied by one less the share',qm(x,qa(Q(1),qn(p.b)))],['the first gap is divided by the share, not one less it',qd(x,p.b)],['the first week is left out of the sum',qd(qm(x,p.b),qa(Q(1),qn(p.b)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ (1 − '+qs(p.b)+') = '+r});
sd('9·inde.counts','9·inde','round times, costs and shortfalls',()=>pick([pick([80,50,70,100,45,90]),pick([1,2,3,5,Q(1,2)]),pick([30,20,21,40,12,10,9,8])]));
//@st
const F_r09inde=a=>a.p/a.q;
const V_r09inde=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r09inde(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* trial-run: the hours of a run to what full speed for all that time would give, hours × 60 × the rated speed */
T('9·inde.full','9·inde','hours','units','the trial-run technique',
  q=>{ if(!(q.v.p>0)) return null; const r=pk([120,60,100,30,20].filter(r=>{ const v=qm(q.v,Q(60*r)); return v.q===1&&v.p<=99999; })); return r?{r}:null; },
  p=>'that is how long a new packing line runs in its trial run, and it is rated at '+p.r+' packs a minute; the trial is judged against what full speed for all that time would give: find those packs, in units',
  (p,x)=>qm(x,Q(60*p.r)),
  (p,x)=>V_r09inde(qm(x,Q(60*p.r)),[[qm(x,Q(p.r)),'the hours are not turned into minutes'],[qm(x,Q(60)),'the rated speed is left out'],[qm(x,Q(p.r,60)),'the rate is divided by 60, as if it were an hour’s'],[qm(x,Q(3600*p.r)),'the hours are turned into seconds']]));
/* trial-run: good units made to the full-time share, good output over full-speed output for all the run */
T('9·inde.share2','9·inde','units','percent','the trial-run technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<600) return null; const K=[]; for(const h of [4,5,6,8,10,12,24]) for(const r of [10,20,30,60,100,120]){ const F=h*60*r; if(F<=99999&&q.v.p<=F&&q.v.p*2>=F&&nice(qd(qm(q.v,Q(100)),Q(F)))) K.push([h,r]); } const k=pk(K); return k?{h:k[0],r:k[1],F:k[0]*60*k[1]}:null; },
  p=>'that is the good packs a new line made in a trial run of '+p.h+' hours, and it is rated at '+p.r+' packs a minute; its full-time share is good packs over what full speed for all the run would give, '+p.F.toLocaleString('en-US')+' packs: find that share, in percent',
  (p,x)=>qd(qm(x,Q(100)),Q(p.F)),
  (p,x)=>V_r09inde(qd(qm(x,Q(100)),Q(p.F)),[[qd(qm(Q(p.F),Q(100)),x),'the share is turned upside down'],[qa(Q(100),qn(qd(qm(x,Q(100)),Q(p.F)))),'the share short of full is given'],[qd(qm(x,Q(100)),Q(p.h*p.r)),'the hours are not turned into minutes'],[qd(qm(x,Q(100)),Q(p.F*2)),'the full-speed output is counted twice']]));
//@src
S('9·inde.s_trial','9·inde','hours','a trial run',()=>{ const n=pk([4,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' times a new packing line’s trial run at '+AT()+': '+n+' hours.'}; });
S('9·inde.s_good','9·inde','units','good packs from a trial run',()=>{ const n=pk([43200,50400,54000,36000,64800,57600]), w=pk(WHO); return {v:Q(n),story:w+' counts the good packs from a new line’s trial run at '+AT()+': '+n.toLocaleString('en-US')+'.'}; });

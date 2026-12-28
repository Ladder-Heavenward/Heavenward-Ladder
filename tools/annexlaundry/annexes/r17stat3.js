/* 17·stat3 How Does a Points Score Stand In for a Formula? (statistics, rung 17). Techniques: points-card, count-once,
   rounded-points, log-score, mark-clock. Numbers only from the page: a card's mean miss is the misses added over the jobs checked
   (6 jobs, misses adding to 3, mean 0.5); a standard score is a reading's distance from its mean in spreads, added with weight +1 or
   −1 (shade −1); rounded points are each worth 0.45 on the log-odds; chance = odds over one plus odds, odds = chance over the rest;
   a mark clock adds 2 years and 60 times the marked share at one site (one-site clocks are straight lines), the gap to a known age
   is the finding. Hours of sun, means and spreads, and the one-site clocks' weights are cases.
   No link: the log-score technique, since a weighted sum of natural logs of the page's readings (ln 3, ln 5) is never an exact
   rational, and its floor and cap either leave a reading as it is or replace it by a fixed value. */
//@nl
const W_r17stat3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* points-card: the mean miss over the jobs a card is checked on */
nl('17·stat3.meanmiss',{cite:'the points-card technique',mk:()=>({n:pick([4,5,6,8,10])}),
  say:(p,x,nm)=>'a points card is checked on '+p.n+' past jobs, and its misses, the visits each job took less its points, add to '+nm+'; give the mean miss, in visits a job',
  f:(x,p)=>qpos(x)&&qlt(x,Q(61))?qd(x,Q(p.n)):null,
  w:(x,p)=>W_r17stat3(qd(x,Q(p.n)),[['the total miss is given, not shared over the jobs',x],['one job fewer is counted',qd(x,Q(p.n-1))],['the jobs are divided by the miss',qd(Q(p.n),x)],['the miss is shared over the jobs twice',qd(x,Q(p.n*p.n))]]),
  ln:(x,p,r)=>'mean miss = '+qs(x)+' ÷ '+p.n+' = '+r});
/* count-once: a reading in spreads from its mean, the term it adds to a count-once sum */
nl('17·stat3.zscore',{cite:'the count-once technique',mk:()=>pick([{m:6,s:2},{m:8,s:3},{m:5,s:2},{m:10,s:4},{m:4,s:1},{m:3,s:1}]),
  say:(p,x,nm)=>'a plot gets '+nm+' hours of sun a day, where the plots average '+p.m+' hours with a spread of '+p.s+'; give its standard score, the term it adds to a count-once sum with weight plus one',
  f:(x,p)=>qpos(x)&&qlt(Q(p.m),x)&&qlt(x,Q(p.m+5*p.s))?qd(qsub(x,Q(p.m)),Q(p.s)):null,
  w:(x,p)=>W_r17stat3(qd(qsub(x,Q(p.m)),Q(p.s)),[['the mean is not taken off',qd(x,Q(p.s))],['the distance is not divided by the spread',qsub(x,Q(p.m))],['the distance is multiplied by the spread',qm(qsub(x,Q(p.m)),Q(p.s))],['the mean is added, not taken off',qd(qa(x,Q(p.m)),Q(p.s))]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.m+') ÷ '+p.s+' = '+r});
/* count-once: two scores with weight +1 and one with weight −1, the sign chosen in advance */
nl('17·stat3.sum',{cite:'the count-once technique',mk:()=>({k:pick([Q(1,2),Q(1),Q(3,2),Q(2),Q(1,4)])}),
  say:(p,x,nm)=>'the standard scores for sun and soil add to '+nm+', and the score for shade is '+qs(p.k)+'; more shade means fewer tomatoes, so shade gets weight minus one: give the count-once sum',
  f:(x,p)=>qpos(x)&&qlt(p.k,x)&&qlt(x,Q(13))?qsub(x,p.k):null,
  w:(x,p)=>W_r17stat3(qsub(x,p.k),[['shade is added with weight plus one',qa(x,p.k)],['shade is left out',x],['shade is taken off twice',qsub(x,qm(Q(2),p.k))]]),
  ln:(x,p,r)=>qs(x)+' − '+qs(p.k)+' = '+r});
/* rounded-points: each point is worth 0.45 on the log-odds */
nl('17·stat3.lift',{cite:'the rounded-points technique',mk:()=>({}),
  say:(p,x,nm)=>'a bus card turns log-odds weights into whole points, each point worth 0.45 on the log-odds; a trip scores '+nm+' points: give how far those points raise the log-odds above a trip with none',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=40?qm(x,Q(9,20)):null; },
  w:x=>W_r17stat3(qm(x,Q(9,20)),[['the points are divided by 0.45 instead of multiplied',qd(x,Q(9,20))],['the points are read straight as log-odds',x],['0.45 is added once, not for each point',qa(x,Q(9,20))]]),
  ln:(x,p,r)=>qs(x)+' × 0.45 = '+r});
/* rounded-points: odds back to a chance, the odds over one plus the odds */
nl('17·stat3.chance',{cite:'the rounded-points technique',mk:()=>({}),
  say:(p,x,nm)=>'a points total reads off as odds of '+nm+' that a bus runs late; give the chance it runs late, the odds over one plus the odds',
  f:x=>qpos(x)&&qlt(x,Q(12))?qd(x,qa(Q(1),x)):null,
  w:x=>W_r17stat3(qd(x,qa(Q(1),x)),[['one over one plus the odds is given, the chance it is on time',qd(Q(1),qa(Q(1),x))],['the odds are read as the chance',x],['the odds are put over the odds less one',qlt(Q(1),x)?qd(x,qsub(x,Q(1))):null],['one over the odds is given',qd(Q(1),x)]]),
  ln:(x,p,r)=>qs(x)+' ÷ (1 + '+qs(x)+') = '+r});
/* rounded-points: a chance to odds, the chance over the rest */
nl('17·stat3.odds',{cite:'the rounded-points technique',mk:()=>({}),
  say:(p,x,nm)=>'a bus runs late with chance '+nm+'; give the odds that it runs late, the chance over the rest',
  f:x=>qpos(x)&&qlt(x,Q(1))?qd(x,qsub(Q(1),x)):null,
  w:x=>W_r17stat3(qd(x,qsub(Q(1),x)),[['the rest is put over the chance',qd(qsub(Q(1),x),x)],['the chance is put over one plus the chance',qd(x,qa(Q(1),x))],['the chance is taken as the odds',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ (1 − '+qs(x)+') = '+r});
sd('17·stat3.counts','17·stat3','misses, hours, scores, odds and chances',()=>pick([pick([3,4,5,6,8,10,12]),pick([7,8,9,10,12]),pick([Q(5,2),Q(3),Q(7,2)]),pick([Q(1,3),Q(1,2),Q(3),Q(4),Q(1,4)]),pick([Q(1,2),Q(1,4),Q(3,4),Q(2,3),Q(1,5)])]));
//@st
const pos_r17stat3=a=>!!a&&a.p>0&&a.q>=1;
const OK_r17stat3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r17stat3=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17stat3(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r17stat3=(a,b)=>qa(a,qn(b));
/* mark-clock: a marked share at one site, in percent, to the age a one-site clock reads, c + w × share */
T('17·stat3.clock','17·stat3','percent','years','the mark-clock technique',
  q=>{ const C=pk([[2,60],[2,40],[1,50],[3,30],[2,25]].filter(([c,w])=>qf(q.v)>0&&qf(q.v)<100&&OK_r17stat3(qa(Q(c),qm(q.v,Q(w,100))),'years'))); return C?{c:C[0],w:C[1]}:null; },
  p=>'that is the marked share of the copies at one chosen site in a whale’s skin sample, and a one-site clock fitted on whales of known age reads the age as '+p.c+' years plus '+p.w+' times the marked share: find the age it reads, in years',
  (p,x)=>qa(Q(p.c),qm(x,Q(p.w,100))),
  (p,x)=>V_r17stat3(qa(Q(p.c),qm(x,Q(p.w,100))),'years',[[qa(Q(p.c),qm(x,Q(p.w))),'the percent is used as if it were the share'],[qm(x,Q(p.w,100)),'the constant is left out'],[qa(Q(p.c),qm(sub_r17stat3(Q(100),x),Q(p.w,100))),'the unmarked share is used'],[qm(Q(p.c+p.w),qd(x,Q(100))),'the constant is multiplied by the share too']]),{par:1});
/* mark-clock: the clock's reading less the known age, the gap that is the finding */
T('17·stat3.gap','17·stat3','years','years','the mark-clock technique',
  (q,c)=>{ const t=pk([5,8,10,12,15,20,25,30].filter(t=>qf(q.v)>t&&qf(q.v)<=t+12&&OK_r17stat3(sub_r17stat3(q.v,Q(t)),'years'))); return t?{t}:null; },
  p=>'that is the age a mark clock reads for a whale first photographed as a calf, whose true age is known to be '+p.t+' years; the gap between the two is the finding: find how many years the clock runs ahead',
  (p,x)=>sub_r17stat3(x,Q(p.t)),
  (p,x)=>V_r17stat3(sub_r17stat3(x,Q(p.t)),'years',[[qa(x,Q(p.t)),'the two ages are added'],[Q(p.t),'the true age is given as the finding'],[x,'the clock’s reading is taken as the finding'],[qd(x,Q(p.t)),'the clock’s reading is divided by the true age']]),{par:1});
//@src
S('17·stat3.s_mark','17·stat3','percent','a marked share from a skin sample',()=>{ const n=pk([20,25,30,40,45,50,55,60,75]), w=pk(WHO); return {v:Q(n),story:w+' reads a whale’s skin sample at '+AT()+': at one chosen site, '+n+' percent of the copies carry the small chemical mark.'}; });

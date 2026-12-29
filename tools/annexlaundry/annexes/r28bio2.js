/* 28·bio2 When Do Two Species Live Together? (biology, rung 28). Techniques: hump, cycle-reading, source-sink, bloom, feedback-rest,
   rare-growth, good-year, invasion-picture, two-pool.
   Numbers from the page: x' = x(1 − x/K) − xy/(1 + x), the fleas resting at x* = 1, the hump's top at (K − 1)/2 and the rest
   y* = (1 − 1/K)(1 + 1); the eaters' peaks lag the prey's by a quarter of the period near the rest; the wood u' = 0.5u(1 − u/100) − 0.2u
   resting at 100(1 − 0.4) = 60, the park at 0.2 × 60/0.3 = 40 (120 at 0.1); the grazers' rest P* = 0.2/(0.3 × 0.4); the rare-growth
   rate 1 − a K_other/K_self (0.6 × 80/100, 0.9 × 100/80, 0.7 × 100/80); two years 1 + δ(1 − δ)(R + 1/R − 2). The other shares,
   rates and the cycle periods are made-up cases.
   No link: the daisies' warmths need fourth powers and a radiation constant; the invasion picture's slopes are read from a picture;
   the two-pool sums need four weights and two times together. */
//@nl
const W_r28bio2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r28bio2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* hump: the top of the prey's rest line y = (1 − x/K)(1 + x) lies at x = (K − 1)/2 */
nl('28·bio2.hump',{cite:'the hump technique',mk:()=>({}),
  say:(p,x,nm)=>'prey with a ceiling of '+nm+' are eaten by eaters whose intake levels off, so the prey’s rest line is the hump y = (1 − x/K)(1 + x); give the prey count at the top of the hump, where its slope is 0',
  f:x=>qlt(Q(1),x)&&qlt(x,Q(60))?G_r28bio2(qd(qsub(x,Q(1)),Q(2))):null,
  w:x=>W_r28bio2(qd(qsub(x,Q(1)),Q(2)),[['the top is taken half way to the ceiling',qd(x,Q(2))],['the 1 is added, not taken away',qd(qa(x,Q(1)),Q(2))],['the halving is left out',qsub(x,Q(1))],['the eaters’ rest at x = 1 is taken as the top',Q(1)]]),
  ln:(x,p,r)=>'top at (K − 1) ÷ 2 = ('+qs(x)+' − 1) ÷ 2 = '+r});
/* hump: with the eaters resting at x* = 1, the eaters at rest are y* = (1 − 1/K)(1 + 1) */
nl('28·bio2.eaters',{cite:'the hump technique',mk:()=>({}),
  say:(p,x,nm)=>'prey with a ceiling of '+nm+' are eaten by eaters that rest when the prey count is 1, on the prey’s rest line y = (1 − x/K)(1 + x); give the eaters’ count at rest',
  f:x=>qlt(Q(1),x)&&qlt(x,Q(100))?G_r28bio2(qm(Q(2),qsub(Q(1),qi(x)))):null,
  w:x=>W_r28bio2(qm(Q(2),qsub(Q(1),qi(x))),[['the factor 1 + x* is left out',qsub(Q(1),qi(x))],['the ceiling is not divided into the prey count',qm(Q(2),qsub(x,Q(1)))],['the prey’s count at the top of the hump is given',qd(qsub(x,Q(1)),Q(2))],['1 − x/K is taken as 1, as if the ceiling were far off',Q(2)]]),
  ln:(x,p,r)=>'y* = (1 − 1/'+qs(x)+')(1 + 1) = '+r});
/* source-sink: a source resting below its ceiling, u* = K(1 − m/r), for growth r = 0.5 and a share m leaving */
nl('28·bio2.source',{cite:'the source-sink technique',mk:()=>pick([{m:Q(1,5),t:'0.2'},{m:Q(1,10),t:'0.1'},{m:Q(1,4),t:'0.25'}]),
  say:(p,x,nm)=>'a wood holds a bird whose count grows at 0.5 a year below a ceiling of '+nm+' pairs, and a share '+p.t+' of its birds leave each year; with u′ = 0.5u(1 − u/K) − mu, give the pairs it rests at',
  f:(x,p)=>{ const n=wh(x); return n&&n>=10?G_r28bio2(qm(x,qsub(Q(1),qm(p.m,Q(2))))):null; },
  w:(x,p)=>W_r28bio2(qm(x,qsub(Q(1),qm(p.m,Q(2)))),[['the share leaving is taken off the ceiling’s share as it stands, not over the growth rate',qm(x,qsub(Q(1),p.m))],['the source is taken to rest at its ceiling',x],['the growth rate is multiplied in, not divided',qm(x,qsub(Q(1),qd(p.m,Q(2))))],['the share leaving is given as the count',qm(x,qm(p.m,Q(2)))]]),
  ln:(x,p,r)=>'u* = '+qs(x)+'(1 − '+p.t+' ÷ 0.5) = '+r});
/* source-sink: the sink rests at its source's surplus over its own loss rate, v* = m u* ÷ d */
nl('28·bio2.sink',{cite:'the source-sink technique',mk:()=>pick([{m:Q(1,5),d:Q(3,10),tm:'0.2',td:'0.3'},{m:Q(1,5),d:Q(1,10),tm:'0.2',td:'0.1'},{m:Q(1,10),d:Q(1,5),tm:'0.1',td:'0.2'},{m:Q(1,4),d:Q(1,2),tm:'0.25',td:'0.5'}]),
  say:(p,x,nm)=>'a wood rests at '+nm+' pairs of a songbird and sends a share '+p.tm+' of them each year to a park nearby, where deaths beat births by '+p.td+' a year; give the pairs the park rests at',
  f:(x,p)=>{ const n=wh(x); return n&&n>=5?G_r28bio2(qd(qm(p.m,x),p.d)):null; },
  w:(x,p)=>W_r28bio2(qd(qm(p.m,x),p.d),[['the wood’s surplus is given, not divided by the park’s loss',qm(p.m,x)],['the loss rate multiplies the surplus',qm(qm(p.m,x),p.d)],['the share leaving is left out',qd(x,p.d)],['the park is taken to match the wood',x]]),
  ln:(x,p,r)=>'v* = '+p.tm+' × '+qs(x)+' ÷ '+p.td+' = '+r});
/* bloom: the plants at rest are set by the grazers' own rates, P* = d/(0.3 × 0.4) */
nl('28·bio2.graze',{cite:'the bloom technique',mk:()=>({}),
  say:(p,x,nm)=>'grazers in a lake eat plants at 0.4 a meeting, keep three tenths of what they eat, and die at '+nm+' a day; their rate Z′ = 0.3 × 0.4PZ − dZ is 0 at rest, so give the plant count at rest',
  f:x=>x.p>0&&x.p<x.q?G_r28bio2(qd(x,Q(3,25))):null,
  w:x=>W_r28bio2(qd(x,Q(3,25)),[['the share kept is left out',qd(x,Q(2,5))],['the rates are multiplied, not divided',qm(x,Q(3,25))],['the grazing rate is left out',qd(x,Q(3,10))],['the plants are taken to rest at the nitrogen’s share, not the grazers’',Q(10)]]),
  ln:(x,p,r)=>'P* = '+qs(x)+' ÷ (0.3 × 0.4) = '+r});
/* rare-growth: a rare kind's growth per head with the other at its own ceiling, 1 − a K_other/K_self */
nl('28·bio2.rare',{cite:'the rare-growth technique',mk:()=>pick([{s:100,o:80},{s:80,o:100},{s:90,o:60},{s:60,o:90},{s:100,o:50}]),
  say:(p,x,nm)=>'a kind of duckweed levels off at '+p.s+' fronds alone, and each frond of a second kind, which levels off at '+p.o+', takes '+nm+' of a frond’s room from it; give its rare-growth rate, 1 − a K_other ÷ K_self, while the second sits at its own rest',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qsub(Q(1),qm(x,Q(p.o,p.s))); return r.p>0?G_r28bio2(r):null; },
  w:(x,p)=>W_r28bio2(qsub(Q(1),qm(x,Q(p.o,p.s))),[['the ceilings are swapped',qsub(Q(1),qm(x,Q(p.s,p.o)))],['the ceilings are left out',qsub(Q(1),x)],['the other kind’s pressure is given, not what it leaves',qm(x,Q(p.o,p.s))],['the rare kind is taken to grow at its full rate',Q(1)]]),
  ln:(x,p,r)=>'1 − '+qs(x)+' × '+p.o+' ÷ '+p.s+' = '+r});
/* good-year: a good year and a bad one multiply a rare kind by 1 + δ(1 − δ)(R + 1/R − 2) */
nl('28·bio2.years',{cite:'the good-year technique',mk:()=>pick([{d:Q(1,2),t:'1/2'},{d:Q(1,3),t:'1/3'},{d:Q(1,4),t:'1/4'}]),
  say:(p,x,nm)=>'on a reef a share '+p.t+' of the adult fish die each year, and a rare kind’s young outnumber the common kind’s by a factor '+nm+' head for head in a good year and by its reciprocal in a bad one; give the factor its count is multiplied by over the two years',
  f:(x,p)=>{ if(!(x.p>0)||qe(x,Q(1))) return null; return G_r28bio2(qa(Q(1),qm(qm(p.d,qsub(Q(1),p.d)),qsub(qa(x,qi(x)),Q(2))))); },
  w:(x,p)=>W_r28bio2(qa(Q(1),qm(qm(p.d,qsub(Q(1),p.d)),qsub(qa(x,qi(x)),Q(2)))),[['the share that survives, 1 − δ, is left out',qa(Q(1),qm(p.d,qsub(qa(x,qi(x)),Q(2))))],['the good and bad years are taken to cancel',Q(1)],['the good year is counted twice',qm(qa(qsub(Q(1),p.d),qm(p.d,x)),qa(qsub(Q(1),p.d),qm(p.d,x)))],['the 2 is not taken off',qa(Q(1),qm(qm(p.d,qsub(Q(1),p.d)),qa(x,qi(x))))]]),
  ln:(x,p,r)=>'(1 − '+p.t+' + '+p.t+' × '+qs(x)+')(1 − '+p.t+' + '+p.t+' ÷ '+qs(x)+') = '+r});
sd('28·bio2.inputs','28·bio2','ceilings, counts, shares and rates',()=>pick([2,3,4,5,7,9,60,100,40,Q(1,2),Q(3,5),Q(7,10),Q(1,5),Q(3,10),2,3]));
//@st
const S4_r28bio2=v=>{ const f=qf(v); return f>=0.001&&f<100000&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
const V_r28bio2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||!S4_r28bio2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* cycle-reading: the period of a cycle near its rest to the lag of the eaters' peaks behind the prey's, a quarter of it */
T('28·bio2.lag','28·bio2','days','days','the cycle-reading technique',
  q=>{ const v=qd(q.v,Q(4)); return nice(v)&&S4_r28bio2(v)&&qf(q.v)>=4&&qf(q.v)<=4000?{}:null; },
  ()=>'that is the period of a cycle of eaters and prey near their rest, from one prey peak to the next; near the rest the eaters’ peaks come a quarter of the period after the prey’s: find that lag in days',
  (p,x)=>qd(x,Q(4)),
  (p,x)=>V_r28bio2(qd(x,Q(4)),[[qd(x,Q(2)),'the eaters are taken to peak half a period after, at the prey’s low'],[x,'the eaters are taken to peak a whole period after'],[qm(x,Q(3,4)),'the lag is read from the eaters’ peak to the prey’s next one']]));
//@src
S('28·bio2.s_cycle','28·bio2','days','a record of mites on oranges',()=>{ const n=pk([40,48,60,80,100,120]), w=pk(WHO); return {v:Q(n),story:w+' keeps two kinds of mite on oranges at '+AT()+': near their rest their counts rise and fall once every '+n+' days.'}; });

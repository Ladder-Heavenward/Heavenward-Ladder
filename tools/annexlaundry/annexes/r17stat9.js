/* 17·stat9 How Fast Does Something Spread Through a Network? (statistics, rung 17). Techniques: pass-on, count-back, shared-part,
   chain, reach-rate, steady-share, go-between. Numbers only from the page: growth 1.3 a day, gap about 2 days; failures 3 to 9 hours
   after the file, most often near 6 (peak 13:00 gives 7:00); machines 60 and 60 with 45 and 5 failed (ratio 9); tries that work with
   chance p and miss with q, a clear member escaping with q to the power of the members passing; a renewed fleet's pass-on number about
   L over A, the share unreached one over it; the go-between's R goes as the visit rate squared and as the sticks. Other counts,
   chances, doubling times and lives are cases. Logs only where exact: a pass-on number that is a power of 2 doubles a whole number of
   times a gap, and a share never reached is read by whole halvings.
   No link: e to the k T and 1 + k T with k = ln 1.3 are never rational; the loss-rate change of the go-between (e to the −μτ) is not
   rational either; the share of hits ending in a total loss (4 of 50) needs a denominator beyond the number-link limits. */
//@nl
const W3_r17stat9=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r17stat9=v=>v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12?v:null;
/* count-back: one source reaching many at once; it is best placed at the peak less the middle delay */
nl('17·stat9.source',{cite:'the count-back technique',mk:()=>pick([{a:3,b:6,c:9},{a:2,b:4,c:6},{a:1,b:3,c:5},{a:4,b:8,c:12},{a:2,b:5,c:8}]),
  say:(p,x,nm)=>'a single hump of failures peaks at hour '+nm+' of the day, counting from midnight, and a member fails between '+p.a+' and '+p.c+' hours after it is reached, most often near '+p.b+'; give the hour at which the one source acted, best placed',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.c&&n<=23?Q(n-p.b):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r17stat9(Q(n-p.b),[['the longest delay is taken off, which gives only the earliest the source can have acted',n-p.c],['the shortest delay is taken off, which gives only the latest',n-p.a],['the source is placed at the peak itself',n],['the middle delay is added, not taken off',n+p.b]]); },
  ln:(x,p,r)=>'peak less the middle delay: '+qs(x)+' − '+p.b+' = '+r});
/* shared-part: the ratio of the hit share among those that used a part to the hit share among those that did not */
nl('17·stat9.ratio',{cite:'the shared-part technique',mk:()=>pick([{u:60,h:5,n:60},{u:50,h:5,n:50},{u:60,h:6,n:30},{u:40,h:4,n:80},{u:30,h:3,n:60},{u:80,h:10,n:40},{u:20,h:2,n:40}]),
  say:(p,x,nm)=>'a part shared by members of a network ran on '+p.u+' of them, of which '+nm+' were hit, and did not run on '+p.n+', of which '+p.h+' were hit; give the ratio of the hit share among those that ran it to the hit share among those that did not',
  f:(x,p)=>{ const n=wh(x); return n&&n<=p.u?ok_r17stat9(Q(n*p.n,p.u*p.h)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r17stat9(Q(n*p.n,p.u*p.h),[['the hit counts are compared, not the hit shares',Q(n,p.h)],['only the hit share among those that ran it is given',Q(n,p.u)],['the ratio is turned over',Q(p.u*p.h,n*p.n)],['the hits are counted over all the members, not over each group',Q(n,p.u+p.n)]]); },
  ln:(x,p,r)=>'('+qs(x)+'/'+p.u+') ÷ ('+p.h+'/'+p.n+') = '+r});
/* chain: a clear member escapes a round only if every try misses, q to the power of the members passing; caught is 1 less that */
nl('17·stat9.caught',{cite:'the chain technique',mk:()=>pick([{q:Q(1,2)},{q:Q(1,3)},{q:Q(2,3)},{q:Q(3,5)},{q:Q(3,4)}]),
  say:(p,x,nm)=>'in a small closed group each try at a clear member works with chance '+qs(qsub(Q(1),p.q))+' and misses with chance '+qs(p.q)+', the tries not affecting each other, and '+nm+(wh(x)===1?' member is':' members are')+' passing it on this round; give the chance the clear member is caught this round',
  f:(x,p)=>{ const n=wh(x); if(!n||n>4) return null; const e=qpow(p.q,n); return e.q<=12?ok_r17stat9(qsub(Q(1),e)):null; },
  w:(x,p)=>{ const n=wh(x), e=qpow(p.q,n); return W3_r17stat9(qsub(Q(1),e),[['the chance of escaping is given, not of being caught',e],['the chances of missing are added, as if escape were '+n+' times q',qsub(Q(1),qm(Q(n),p.q))],['the chances of a try working are added',qm(Q(n),qsub(Q(1),p.q))],['only one try is counted',qsub(Q(1),p.q)]]); },
  ln:(x,p,r)=>'1 − '+qs(p.q)+' to the power '+qs(x)+' = 1 − '+qs(qpow(p.q,wh(x)))+' = '+r});
/* go-between: the visit rate counts twice in the pass-on number, the number of go-betweens once */
nl('17·stat9.visits',{cite:'the go-between technique',mk:()=>({k:pick([2,3]),s:pick([0,0,1])}),
  say:(p,x,nm)=>'a spread that rides on memory sticks has pass-on number '+nm+'; '+(p.s?'the sticks for each machine are cut to one '+(p.k===2?'half':'third'):'each stick is plugged in '+(p.k===2?'half':'a third')+' as often')+', all else the same: give the new pass-on number',
  f:(x,p)=>qpos(x)?ok_r17stat9(p.s?qd(x,Q(p.k)):qd(x,Q(p.k*p.k))):null,
  w:(x,p)=>W3_r17stat9(p.s?qd(x,Q(p.k)):qd(x,Q(p.k*p.k)),p.s?[['the sticks are taken to count squared, like the visit rate',qd(x,Q(p.k*p.k))],['the pass-on number is taken not to depend on the sticks',x],['the number is multiplied, not divided',qm(x,Q(p.k))]]
    :[['the visit rate is counted once, not twice',qd(x,Q(p.k))],['the visit rate is counted three times',qd(x,Q(p.k*p.k*p.k))],['the number is multiplied, not divided',qm(x,Q(p.k*p.k))]]),
  ln:(x,p,r)=>p.s?qs(x)+' ÷ '+p.k+' = '+r:qs(x)+' ÷ '+p.k+'² = '+r});
/* steady-share: a spread that keeps going in a renewed group leaves one over the pass-on number unreached */
nl('17·stat9.unreached',{cite:'the steady-share technique',mk:()=>({}),
  say:(p,x,nm)=>'a spread keeps going without growing or dying in a group renewed by unreached members, and its pass-on number is '+nm+'; give the share of the group left unreached',
  f:x=>qpos(x)&&qlt(Q(1),x)&&qlt(x,Q(13))?ok_r17stat9(qd(Q(1),x)):null,
  w:x=>W3_r17stat9(qd(Q(1),x),[['the share reached is given, not the share unreached',qsub(Q(1),qd(Q(1),x))],['the member passing is counted in, one over one more',qd(Q(1),qa(x,Q(1)))],['the share is taken as the pass-on number less one',qsub(x,Q(1))],['each member is taken to pass it to one over the square',qd(Q(1),qm(x,x))]]),
  ln:(x,p,r)=>'unreached share = 1 ÷ '+qs(x)+' = '+r});
/* reach-rate: at a steady reach rate the share never reached falls by equal factors over equal ages; here it halves every h years */
nl('17·stat9.halving',{cite:'the reach-rate technique',mk:()=>({h:pick([1,2,2,3,4,5,10])}),
  say:(p,x,nm)=>'members are reached at a steady rate, so the share never reached falls by equal factors over equal ages, halving every '+p.h+' years; give the share never reached at '+nm+' years old',
  f:(x,p)=>{ const n=wh(x); if(!n||n%p.h) return null; const k=n/p.h; return k>=2&&k<=3?Q(1,Math.pow(2,k)):null; },
  w:(x,p)=>{ const k=wh(x)/p.h, s=Q(1,Math.pow(2,k)); return W3_r17stat9(s,[['the share reached is given, not the share never reached',qsub(Q(1),s)],['one halving too few is counted',qm(s,Q(2))],['one halving too many is counted',qd(s,Q(2))],['the halvings are taken as equal steps down, one over the count plus one',Q(1,k+1)],['the age itself is taken as the count of halvings',p.h>1&&wh(x)<=3?Q(1,Math.pow(2,wh(x))):null]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.h+' = '+(wh(x)/p.h)+' halvings: (1/2) to that power = '+r});
sd('17·stat9.counts','17·stat9','hours, counts of members and pass-on numbers',()=>pick([pick([11,12,13,14,15,16]),pick([10,20,30,40,45]),pick([1,2,3]),pick([2,3,4,6,8,9]),pick([4,6,8,10,12,20])]));
//@st
const OK_r17stat9=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.p/v.q<=99999; };
const V_r17stat9=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17stat9(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* pass-on: the gap between rounds in days to the doubling time in days, for a pass-on number that is a power of 2 */
T('17·stat9.gap','17·stat9','days','days','the pass-on technique',
  q=>{ const c=pk([[4,2],[8,3],[16,4]].filter(([R,k])=>OK_r17stat9(qd(q.v,Q(k)),'days')&&qf(q.v)<=1000)); return c?{R:c[0],k:c[1]}:null; },
  p=>'that is the gap from a member being reached to passing it on, the same for every member, in a spread where each passes it to '+p.R+' new members early on; the count is multiplied by '+p.R+' over each gap, so the doubling time is the gap times ln 2 over ln '+p.R+': find the doubling time in days',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r17stat9(qd(x,Q(p.k)),'days',[[qm(x,Q(p.k)),'the gap is multiplied by the doublings in it, not divided'],[qd(x,Q(p.R)),'the gap is divided by the pass-on number, not by its log to base 2'],[qd(x,Q(p.k+1)),'one doubling too many is counted in each gap'],[qd(x,Q(p.R-1)),'the gap is divided by the new members less one']]));
/* pass-on: new members reached a day early on, doubling every d days, to the count t days later */
T('17·stat9.grow','17·stat9','members','members','the pass-on technique',
  q=>{ if(q.v.q!==1) return null; const c=pk([[2,1],[2,2],[3,2],[5,1],[3,3],[7,1],[4,2]].filter(([d,j])=>OK_r17stat9(qm(q.v,Q(Math.pow(2,j))),'members')&&qf(q.v)*Math.pow(2,j)<=20000)); return c?{d:c[0],j:c[1]}:null; },
  p=>'that is the count of new members a spread reaches in one day early on, while it grows by equal factors over equal steps of time and doubles every '+p.d+' days: find the new members it reaches in one day, '+(p.d*p.j)+' days later',
  (p,x)=>qm(x,Q(Math.pow(2,p.j))),
  (p,x)=>V_r17stat9(qm(x,Q(Math.pow(2,p.j))),'members',[[qm(x,Q(p.j+1)),'the count is taken to grow by equal steps, one starting count each doubling time'],[qm(x,Q(Math.pow(2,p.j-1))),'one doubling too few is counted'],[qm(x,Q(Math.pow(2,p.j+1))),'one doubling too many is counted'],[qm(x,Q(2*p.d*p.j)),'the days are doubled and multiplied in']]));
/* steady-share: a member's life in a renewed group to the average age at first reach, A = L over R */
T('17·stat9.firstage','17·stat9','years','years','the steady-share technique',
  q=>{ const R=pk([2,3,4,5,6,8,10].filter(R=>OK_r17stat9(qd(q.v,Q(R)),'years')&&qf(q.v)<=80)); return R?{R}:null; },
  p=>'that is how long each member of a group is kept before it is replaced by an unreached one; a spread keeps going in the group with pass-on number '+p.R+', and that number is about the life over the average age at first reach: find the average age at first reach, in years',
  (p,x)=>qd(x,Q(p.R)),
  (p,x)=>V_r17stat9(qd(x,Q(p.R)),'years',[[qm(x,Q(p.R)),'the life is multiplied by the pass-on number'],[qd(Q(p.R),x),'the pass-on number is divided by the life'],[qd(x,Q(2*p.R)),'the life is halved first, as if members were met half-way through it'],[qd(x,Q(p.R+1)),'the member passing it is counted in with those it passes to']]));
//@src
S('17·stat9.s_gap','17·stat9','days','the gap in a chain message',()=>{ const n=pk([2,3,4,6,8,12]), w=pk(WHO); return {v:Q(n),story:w+' follows a chain message at '+AT()+': a phone passes it on about '+n+' days after getting it.'}; });
S('17·stat9.s_new','17·stat9','members','phones newly reached in a day',()=>{ const n=pk([100,200,250,300,400,500]), w=pk(WHO); return {v:Q(n),story:w+' counts the members of a phone network that a chain message newly reaches in one day at '+AT()+': '+n+'.'}; });
S('17·stat9.s_life','17·stat9','years','a fleet’s phone life',()=>{ const n=pk([4,6,8,10,12,20]), w=pk(WHO); return {v:Q(n),story:w+' keeps a fleet of company phones at '+AT()+' and replaces each one after '+n+' years.'}; });

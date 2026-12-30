/* 30·eng7 How Do Many Users Take Turns on One Path? (engineering, rung 30). Techniques: held-section, slot, shared-pool, busy-share.
   Numbers only from the page: a section 6 km at 30 km an hour held 12 minutes, 60 ÷ 12 = 5 trains an hour; k slots spread in a cycle of
   n never leave a wait over n ÷ k (A B A C A B A D: 8 slots); 5 houses, the other 4, two lines wait if two or more are on, which one: 4 ways;
   one shared machine, 4 jobs an hour at 10 minutes each, busy share 4 ÷ 6, average in the system ρ ÷ (1 − ρ) = 2, at 5 an hour 5.
   Other speeds, cycles and counts are made-up cases.
   No link: the chance of waiting itself (0.9⁴ and the like) has denominators too large for a card; the ways it is counted are linked. */
//@nl
const W3_r30eng7=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* held-section: the trains an hour a section carries, from the minutes each train holds it */
nl('30·eng7.trains',{cite:'the held-section technique',mk:()=>({}),
  say:(p,x,nm)=>'a section of single track is held by each train for '+nm+' minutes, from entering until it leaves, one train at a time; give how many trains an hour it carries, both ways together',
  f:x=>qlt(x,Q(1))||qlt(Q(60),x)?null:qd(Q(60),x),
  w:x=>W3_r30eng7(qd(Q(60),x),[['the held time is taken off the hour, not divided into it',qsub(Q(60),x)],['the count is halved, as if each direction needed its own turn',qd(Q(30),x)],['the sections are taken as halved, which doubles the count',qd(Q(120),x)],['the hour is multiplied by the held time',qm(Q(60),x)]]),
  ln:(x,p,r)=>'trains an hour = 60 ÷ '+qs(x)+' = '+r});
/* slot: k places spread evenly in a cycle of n slots never leave a wait over n ÷ k */
nl('30·eng7.wait',{cite:'the slot technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'a slot table repeats a cycle of '+nm+' slots, and one task has '+p.k+' places in it, spread evenly; give the longest wait of that task, in slots',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n<=96?Q(n,p.k):null; },
  w:(x,p)=>W3_r30eng7(Q(x.p,p.k),[['the whole cycle is taken as the wait',x],['the task’s places are taken off the cycle instead of dividing it',Q(x.p-p.k)],['the task’s own places are taken as the wait',Q(p.k)],['the cycle is multiplied by the places',Q(x.p*p.k)]]),
  ln:(x,p,r)=>'longest wait = n ÷ k = '+qs(x)+' ÷ '+p.k+' = '+r});
/* shared-pool: with two lines a user waits only when two or more others are on; the ways exactly two of n others can be the ones on */
nl('30·eng7.ways',{cite:'the shared-pool technique',mk:()=>({}),
  say:(p,x,nm)=>'a house shares two lines with '+nm+' other houses, and it waits only when two or more of the others are on; give in how many ways exactly two of the others can be the ones on, each pair counted once',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=40?Q(n*(n-1)/2):null; },
  w:x=>{ const n=x.p; return W3_r30eng7(Q(n*(n-1)/2),[['each pair is counted twice, once in each order',Q(n*(n-1))],['only the ways one other is on are counted',Q(n)],['the house itself is counted among the others',Q((n+1)*n/2)],['the others are paired off, not chosen two at a time',Q(Math.floor(n/2))]]); },
  ln:(x,p,r)=>'pairs of '+qs(x)+' = '+qs(x)+' × '+(x.p-1)+' ÷ 2 = '+r});
/* busy-share: the share of time a path is busy is the arrival rate times the average time each holds it */
nl('30·eng7.busy',{cite:'the busy-share technique',mk:()=>({m:pick([5,6,10,12,15,20])}),
  say:(p,x,nm)=>'jobs come to one shared machine at random, '+nm+' an hour, and each holds it '+p.m+' minutes on average; give the share of the time the machine is busy',
  f:(x,p)=>{ const r=qm(x,Q(p.m,60)); return qpos(x)&&qlt(r,Q(1))?r:null; },
  w:(x,p)=>{ const r=qm(x,Q(p.m,60)); return W3_r30eng7(r,[['the share left idle is given',qsub(Q(1),r)],['the rate is divided by the minutes, not multiplied',qd(x,Q(p.m))],['the minutes are not turned into hours',qm(x,Q(p.m))],['the hour is divided by the minutes, the jobs it could serve',Q(60,p.m)]]); },
  ln:(x,p,r)=>'ρ = '+qs(x)+' × '+p.m+' ÷ 60 = '+r});
/* busy-share: the average number waiting or being served at one path is ρ ÷ (1 − ρ), that is arrivals over (service − arrivals) */
nl('30·eng7.line',{cite:'the busy-share technique',mk:()=>({s:pick([6,8,10,12,15,20,30])}),
  say:(p,x,nm)=>'jobs come to one shared machine at random, '+nm+' an hour, and it can serve '+p.s+' an hour; the busy share ρ is the one over the other, and the average number waiting or being served is ρ ÷ (1 − ρ): give that number',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.s))?qd(x,qsub(Q(p.s),x)):null,
  w:(x,p)=>W3_r30eng7(qd(x,qsub(Q(p.s),x)),[['the busy share is given, not the line',qd(x,Q(p.s))],['the share left idle is put on top',qd(qsub(Q(p.s),x),x)],['the service rate is put on top',qd(Q(p.s),qsub(Q(p.s),x))],['the two rates are added below, not taken apart',qd(x,qa(Q(p.s),x))]]),
  ln:(x,p,r)=>'ρ ÷ (1 − ρ) = '+qs(x)+' ÷ ('+p.s+' − '+qs(x)+') = '+r});
sd('30·eng7.counts','30·eng7','held minutes, slots, houses and jobs an hour',()=>pick([2,3,4,5,6,8,10,12,15,16,20,24]));
//@st
const EQ_r30eng7=(a,b)=>a.p*b.q===b.p*a.q;
const OK_r30eng7=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f>99999) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const V3_r30eng7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30eng7(v)||EQ_r30eng7(v,r)||o.some(z=>EQ_r30eng7(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* held-section: kilometres of a section to the minutes each train holds it, at a set speed */
const W_r30eng7_held=(p,x)=>V3_r30eng7(qm(x,Q(60,p.v)),[[qd(x,Q(p.v)),'the hours are given, not turned into minutes'],[qm(x,Q(p.v,60)),'the speed is multiplied by the length, not divided into it'],[qm(x,Q(30,p.v)),'the minutes are halved, as if a train held only half the section'],[qm(x,Q(120,p.v)),'the section is counted twice, once each way']]);
T('30·eng7.held','30·eng7','kilometres','minutes','the held-section technique',
  q=>{ const v=pk([30,40,60,80,120].filter(v=>{ const r=qm(q.v,Q(60,v)); return nice(r)&&OK_r30eng7(r)&&qf(r)>=1&&qf(r)<=120&&W_r30eng7_held({v},q.v).length===3; })); return v?{v}:null; },
  p=>'that is the length of a section of single track between two passing places, run at '+p.v+' kilometres an hour, and one train at a time holds it from entering until it leaves: find in minutes how long each train holds it',
  (p,x)=>qm(x,Q(60,p.v)),W_r30eng7_held);
/* slot: the length of a repeating cycle to the longest wait of a task with k places spread evenly in it */
const W_r30eng7_slot=(p,x)=>V3_r30eng7(qd(x,Q(p.k)),[[x,'the whole cycle is taken as the wait'],[qm(x,Q(p.k)),'the cycle is multiplied by the places, not divided'],[qd(x,Q(2*p.k)),'the gap between places is halved again'],[qd(x,Q(p.k+1)),'the cycle is cut into one piece more than the places']]);
T('30·eng7.slot','30·eng7','milliseconds','milliseconds','the slot technique',
  q=>{ const k=pk([2,3,4,8].filter(k=>{ const r=qd(q.v,Q(k)); return nice(r)&&OK_r30eng7(r)&&qf(q.v)<=1000&&W_r30eng7_slot({k},q.v).length===3; })); return k?{k}:null; },
  p=>'that is how long one cycle of a slot table lasts, and a task has '+p.k+' places in the cycle, spread evenly, so it never waits more than the cycle over its places: find its longest wait in milliseconds',
  (p,x)=>qd(x,Q(p.k)),W_r30eng7_slot);
//@src
S('30·eng7.s_track','30·eng7','kilometres','a section of single track',()=>{ const n=pk([3,4,5,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' walks a single-track line at '+AT()+' and measures the stretch between two passing places: '+n+' kilometres.'}; });
S('30·eng7.s_cycle','30·eng7','milliseconds','a slot table’s cycle',()=>{ const n=pk([8,12,16,20,24,40]), w=pk(WHO); return {v:Q(n),story:w+' reads the slot table of a motor controller at '+AT()+': one cycle lasts '+n+' milliseconds.'}; });

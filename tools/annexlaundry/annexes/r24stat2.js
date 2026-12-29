/* 24·stat2 What Does Surviving So Far Say About Surviving Longer? (statistics, rung 24). Techniques: area, grows-with-age,
   mixed-hazard, rival-cause, seen-against-expected, stretch, hot-test.
   Numbers only from the page: a straight-line curve from 1 to 0 at T has average T/2; a power tail (t₀/t)^a leaves t/(a − 1) still
   to come; a mixed box's hazard is the members' hazards weighted by their shares still going; rival steady hazards (0.2 and 0.3 a
   year) share the endings in proportion to their hazards; an old-grease bearing's expected share of a failure is its share of those
   still turning (6/12, 5/11, ...); a stretch φ multiplies every time (the cool record twice the hot).
   Hazards of 1 and 1/2 a year in a box of 6 lamps, other powers, hazards and stretch factors are made-up cases.
   No link: hot-test fits logs of lives against one over the kelvin temperature and carries back by e to a power, never exact; the
   rival shares by a finite time need e. */
//@nl
const W_r24stat2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* mixed-hazard: a box of 6 lamps, x frail at hazard 1 a year and the rest sturdy at 1/2: hazard at the start (x + 6)/12 */
nl('24·stat2.mix',{cite:'the mixed-hazard technique',mk:()=>({}),
  say:(p,x,nm)=>'a box of 6 new lamps holds '+nm+' frail ones with a steady hazard of 1 a year, the rest sturdy with a steady hazard of 1/2 a year; give the box’s hazard at the start, a year',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=5?Q(n+6,12):null; },
  w:x=>{ const n=wh(x); return n?W_r24stat2(Q(n+6,12),[['the two hazards are averaged without their shares',Q(3,4)],['the sturdy lamps are left out',Q(n,6)],['the shares are swapped between the kinds',Q(12-n,12)],['the hazards are added, not weighted',Q(3,2)]]):[]; },
  ln:(x,p,r)=>'(1 · '+qs(x)+' + 1/2 · '+(6-wh(x))+') ÷ 6 = '+r});
/* rival-cause: in the long run the seal takes its hazard's share of the endings, s/(s + m) */
nl('24·stat2.rival',{cite:'the rival-cause technique',mk:()=>({s:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a pump leaves service when its seal fails, at a steady hazard of '+p.s+' in 10 a year, or when its motor fails, at '+nm+' in 10 a year, whichever comes first; give the share of pumps that end by the seal in the long run',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=9&&n!==p.s&&p.s+n<=12?Q(p.s,p.s+n):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r24stat2(Q(p.s,p.s+n),[['the motor’s share is given',Q(n,p.s+n)],['the motor failures are treated as leaving early, so every pump ends by the seal at last',Q(1)],['the hazards are put over each other',Q(p.s,n)],['the seal’s hazard is read as the share',Q(p.s,10)]]):[]; },
  ln:(x,p,r)=>p.s+' ÷ ('+p.s+' + '+qs(x)+') = '+r});
/* seen-against-expected: at a failure, the old-grease bearings' expected share is their share of those still turning */
nl('24·stat2.expect',{cite:'the seen-against-expected technique',mk:()=>({k:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'two greases are tested side by side; at one failure '+nm+' bearings are still turning, '+p.k+' of them with the old grease; give the old grease’s expected share of that failure if the greases are alike',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n<=12?Q(p.k,n):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r24stat2(Q(p.k,n),[['the new grease’s share is given',Q(n-p.k,n)],['each grease is given half, whoever is left',Q(1,2)],['the failed bearing is taken out first',n>p.k+1?Q(p.k,n-1):null],['the old grease is put over the new',n-p.k<=12?Q(p.k,n-p.k):null]]):[]; },
  ln:(x,p,r)=>p.k+' ÷ '+qs(x)+' = '+r});
sd('24·stat2.counts','24·stat2','counts of lamps, bearings and hazards in tenths',()=>pick([1,2,3,4,5,6,7,8,9,10,11,12]));
//@st
const SI_r24stat2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24stat2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24stat2(v);
const V_r24stat2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24stat2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* area: years to the end of a straight-line curve to the average life, the triangle's T/2 */
T('24·stat2.worn','24·stat2','years','years','the area technique',
  q=>qf(q.v)<=200&&OK_r24stat2(qd(q.v,Q(2)))?{}:null,
  ()=>'that is the time by which every part of a worn kind has gone, its share still going falling in a straight line from 1 to 0, and the average life is the area under that curve: find the average life in years',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V_r24stat2(qd(x,Q(2)),[[x,'the time when all are gone is taken as the average'],[qd(x,Q(4)),'the triangle is halved twice'],[qm(x,Q(2,3)),'the average is put two thirds of the way along'],[qd(x,Q(3)),'the area is taken as a third, as for a cone']]));
/* grows-with-age: years in print to the life still to come under a power tail, t/(a − 1) */
T('24·stat2.still','24·stat2','years','years','the grows-with-age technique',
  q=>{ const a=pk([Q(3,2),Q(3),Q(5),Q(5,4)].filter(a=>qf(q.v)<=200&&OK_r24stat2(qd(q.v,qa(a,Q(-1)))))); return a?{a}:null; },
  p=>'that is how long a thing has lasted so far, and the share of its kind still going falls as (t₀/t) to the power '+qs(p.a)+'; the life still to come is the area beyond t over the share at t, t/(a − 1): find it in years',
  (p,x)=>qd(x,qa(p.a,Q(-1))),
  (p,x)=>V_r24stat2(qd(x,qa(p.a,Q(-1))),[[qd(x,p.a),'the power itself is used, not one less'],[qm(x,qa(p.a,Q(-1))),'the age is multiplied by a − 1'],[qm(x,qd(p.a,qa(p.a,Q(-1)))),'the age so far is counted in, giving the whole life'],[x,'the life to come is taken to equal the age, as for a power of 2']]));
/* stretch: hours in the hot room's record to the matching hours in the cool room's, times φ */
T('24·stat2.stretch','24·stat2','hours','hours','the stretch technique',
  q=>{ const f=pk([2,3,4,5].filter(f=>OK_r24stat2(qm(q.v,Q(f))))); return f?{f}:null; },
  p=>'that is a time in the record of glue joints failing in a hot room; joints in a cool room fail in the same pattern stretched in time, every time '+p.f+' times as long: find the matching time in the cool room, in hours',
  (p,x)=>qm(x,Q(p.f)),
  (p,x)=>V_r24stat2(qm(x,Q(p.f)),[[qd(x,Q(p.f)),'the stretch is used the wrong way'],[qa(x,Q(p.f)),'the stretch is added to the time, as if in logs'],[qm(x,Q(p.f*p.f)),'the stretch is squared, as for a hazard']]));
//@src
S('24·stat2.s_worn','24·stat2','years','a part that wears out',()=>{ const n=pk([4,6,8,10,20]), w=pk(WHO); return {v:Q(n),story:w+' keeps records at '+AT()+' of a part that wears out steadily: none lasts past '+n+' years.'}; });
S('24·stat2.s_glue','24·stat2','hours','a glue joint on a hot test',()=>{ const n=pk([120,250,400,500,800]), w=pk(WHO); return {v:Q(n),story:w+' runs glue joints in a hot room at '+AT()+': the first fails after '+n+' hours.'}; });

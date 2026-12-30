/* 40·chme How Is a Plant Run by Recipe and Tripped by Logic? (chemical engineering, rung 40). Techniques: recipe-split, phase-state,
   spread-control, far-supervision, trip-apart, trip-valve, let-down-in-turn, alarm-register.
   Numbers only from the page: 200 stations asked in turn at 0.5 s each, a round of 100 s that a change may wait; key causes on three
   sensors tripping when any two agree, (A∧B)∨(A∧C)∨(B∧C); a fault found only by testing hides on average half the interval between
   tests (a year: about 6 months); 10 min to act × 2 % a minute = 20 %, the alarm at most 90 % − 20 % = 70 %; six units let down in groups.
   Stations: far-supervision (seconds to ask one station to seconds a round), trip-valve (weeks between tests to days hidden),
   alarm-register (minutes to act to percent of room, then the room to the highest alarm setting below the trip).
   No link: recipe-split and phase-state split plants and recipes and name states, a fixed list with nothing to work out; spread-control's
   cycle adds up to one cycle of delay, the same amount again (filler); let-down-in-turn's time constant is the set time over ln 2,
   which is not exact (its groups are counted in a number link instead). */
//@nl
const W_r40chme=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* trip-apart: n sensors on one cause, tripping when any two agree: one AND for each pair, joined by OR */
nl('40·chme.vote',{cite:'the trip-apart technique',mk:()=>({}),
  say:(p,x,nm)=>'a key cause in a trip system is watched by '+nm+' sensors and trips when any two agree, its logic joining by OR one AND for each pair of sensors; give how many ANDs the logic holds',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=40?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return W_r40chme(Q(n*(n-1)/2),[['each pair is counted both ways round',n*(n-1)],['each sensor is paired with itself too',n*(n+1)/2],['one AND is taken for each sensor',n],['all the sensors are taken to have to agree, in one AND',1],['every sensor is paired with every sensor, itself too, both ways',n*n]]); },
  ln:(x,p,r)=>'pairs = '+qs(x)+' × ('+qs(x)+' − 1) ÷ 2 = '+r});
/* let-down-in-turn: units opened in groups a few minutes apart, so the flare carries one group's starting flow at a time */
nl('40·chme.groups',{cite:'the let-down-in-turn technique',mk:()=>({g:pick([2,3])}),
  say:(p,x,nm)=>'on a site trip, '+nm+' units are let down to the flare in groups of '+p.g+', each group opening a few minutes after the one before; give how many groups open in turn',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.g&&n%p.g===0&&n<=90?Q(n/p.g):null; },
  w:(x,p)=>{ const n=wh(x); return W_r40chme(Q(n/p.g),[['the units in one group are counted, not the groups',p.g],['every unit is taken to open on its own',n],['one group too many is counted, for a gap after the last',n/p.g+1],['the units are multiplied by the group’s size',n*p.g]]); },
  ln:(x,p,r)=>'groups = '+qs(x)+' ÷ '+p.g+' = '+r});
sd('40·chme.counts','40·chme','sensors on a cause and units on a site',()=>pick([3,4,5,6,8,9,12,18]));
//@st
const OK_r40chme=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!nice(v)||v.p/v.q>99999) return false; const T=BigInt(10);
  for(let E=-12;E<=12;E+=3){ const k=1-E; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r40chme=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r40chme(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SB_r40chme=(a,b)=>Q(a.p*b.q-b.p*a.q,a.q*b.q);
const WR_r40chme=(x,n)=>V_r40chme(qm(x,Q(n)),[[qd(x,Q(n)),'the time is shared among the stations, not taken once for each'],[qm(x,Q(n/2)),'the average wait, half a round, is given instead of the longest'],[qm(x,Q(n-1)),'the station that saw the change is left out of the round'],[qm(x,Q(2*n)),'each station is taken to be asked twice, once for readings and once for set points']]);
/* far-supervision: seconds to ask one far station to seconds for a full round of n stations */
T('40·chme.round','40·chme','seconds','seconds','the far-supervision technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>20) return null; const n=pk([10,20,50,100,200].filter(n=>{ const v=qm(q.v,Q(n)); return qf(v)<=900&&OK_r40chme(v)&&WR_r40chme(q.v,n).length===3; })); return n?{n}:null; },
  p=>'that is how long a central station takes to ask one far station for its readings over a slow link, and it asks '+p.n+' stations in turn: find how long one full round takes, the longest a change may wait to be seen, in seconds',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>WR_r40chme(x,p.n));
/* trip-valve: weeks between tests to the average days a fault found only by testing lies hidden, half the interval, 7 days a week */
const WH_r40chme=x=>V_r40chme(qm(x,Q(7,2)),[[qm(x,Q(7)),'the fault is taken to hide the whole time between tests'],[qd(x,Q(2)),'the half is taken but left in weeks'],[qm(x,Q(5,2)),'a week is taken as five working days'],[qm(x,Q(7,4)),'the half is halved again']]);
T('40·chme.hide','40·chme','weeks','days','the trip-valve technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)<1||qf(q.v)>250) return null; return OK_r40chme(qm(q.v,Q(7,2)))&&WH_r40chme(q.v).length===3?{}:null; },
  ()=>'that is the time between tests of a trip valve that may sit open for years and stick; a fault found only by testing lies hidden, on average, half the time between tests, and a week is 7 days: find that average hidden time in days',
  (p,x)=>qm(x,Q(7,2)),
  (p,x)=>WH_r40chme(x));
/* alarm-register: minutes the operator needs to act to the room, in percent of full, the fastest rise eats in that time */
const WM_r40chme=(x,r)=>V_r40chme(qm(x,Q(r)),[[qd(x,Q(r)),'the time to act is divided by the rise'],[Q(r),'one minute’s rise is taken as the room'],[qa(x,Q(r)),'the time and the rise are added'],[qm(x,Q(r*2)),'the rise is counted twice, once to the alarm and once to the trip']]);
T('40·chme.room','40·chme','minutes','percent','the alarm-register technique',
  q=>{ if(!(q.v.p>0)) return null; const r=pk([2,3,4,5].filter(r=>{ const v=qm(q.v,Q(r)); return qf(v)>=2&&qf(v)<=60&&OK_r40chme(v)&&WM_r40chme(q.v,r).length===3; })); return r?{r}:null; },
  p=>'that is the time an operator needs to find why a tank’s level is rising and act, and the level can rise at most '+p.r+' percent of full a minute: find the room the alarm must leave below the trip, in percent of full',
  (p,x)=>qm(x,Q(p.r)),
  (p,x)=>WM_r40chme(x,p.r));
/* alarm-register: the room in percent to the highest alarm setting below a trip at t percent full (added, not multiplied) */
const WA_r40chme=(x,t)=>V_r40chme(SB_r40chme(Q(t),x),[[qa(Q(t),x),'the room is added above the trip'],[x,'the room itself is taken as the setting'],[SB_r40chme(Q(100),x),'the room is left below a full tank, not below the trip'],[SB_r40chme(Q(t),qd(x,Q(2))),'only half the room is left']]);
T('40·chme.alarm','40·chme','percent','percent','the alarm-register technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const t=pk([90,95].filter(t=>qf(q.v)>=2&&qf(q.v)<=t-20&&OK_r40chme(SB_r40chme(Q(t),q.v))&&WA_r40chme(q.v,t).length===3)); return t?{t}:null; },
  p=>'that is the room an alarm must leave for the operator to act before a tank’s feed trips at '+p.t+' percent full: find the highest level at which the alarm may sit, in percent of full',
  (p,x)=>SB_r40chme(Q(p.t),x),
  (p,x)=>WA_r40chme(x,p.t),{par:1});
//@src
S('40·chme.s_poll','40·chme','seconds','one far station’s answer',()=>{ const n=pk([[1,2],[2,1],[3,2],[5,2]]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' times how long a far pumping station takes to answer one poll from the central room at '+AT()+': '+(n[0]/n[1])+' seconds.'}; });
S('40·chme.s_act','40·chme','minutes','the time to act on an alarm',()=>{ const n=pk([5,6,8,10,12,15]), w=pk(WHO); return {v:Q(n),story:w+' writes in the alarm register at '+AT()+' that the operator needs '+n+' minutes to find the cause of a rising level and act.'}; });
S('40·chme.s_test','40·chme','weeks','the time between valve tests',()=>{ const n=pk([2,4,6,8,12,26,52]), w=pk(WHO); return {v:Q(n),story:w+' plans the part-way tests of a trip valve at '+AT()+': one every '+n+' weeks.'}; });

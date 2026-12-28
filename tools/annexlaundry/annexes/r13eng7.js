/* 13·eng7 How Are Two Machines Kept in Step? (engineering, rung 13). Techniques: drift, reset, shared-beat, instant.
   Numbers only from the page: a clock gaining 3 s a day, 3 × 30 = 90 s; a store of 125 µs, a rate difference of 1 µs a second, 125 s
   between slips; a copy gaining 4 s an hour, reset each hour, 4 s at most, 96 s a day alone; 6 stations on a 60 s cycle, 10 s a window,
   0.02 s each second × 60 = 1.2 s, under half a window of 5 s. Other gains, stores, cycles and station counts are cases.
   No link: the shared-beat technique makes the rate difference nothing, so the drift is 0 whatever comes in; a link giving 0 has no
   amount to hand on. No new units. */
//@nl
const W3_r13eng7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* instant: a cycle shared among n stations gives each a window of the cycle over n */
nl('13·eng7.window',{cite:'the instant technique',mk:()=>({C:pick([60,120,30,90])}),
  say:(p,x,nm)=>'a shared line picks one of '+nm+' stations by its own instant in a cycle of '+p.C+' s that every station keeps; give the window each station owns, in seconds',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=30?qd(Q(p.C),x):null; },
  w:(x,p)=>W3_r13eng7(qd(Q(p.C),x),[['the stations are divided by the cycle',qd(x,Q(p.C))],['half a window is given, the drift it may stand',qd(Q(p.C),qm(x,Q(2)))],['one station is taken to own the whole cycle',Q(p.C)],['the cycle is shared among one station too few',x.p>2?qd(Q(p.C),Q(x.p-1)):null]]),
  ln:(x,p,r)=>p.C+' ÷ '+qs(x)+' = '+r});
/* instant: the drift in one cycle must stay under half a window: the cycle over the stations, halved */
nl('13·eng7.half',{cite:'the instant technique',mk:()=>({C:pick([60,120,30])}),
  say:(p,x,nm)=>'a cycle of '+p.C+' s is shared among '+nm+' stations, each owning an equal window, and the clocks are reset every cycle; give the half window, in seconds, that one cycle’s drift must stay under',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=30?qd(Q(p.C),qm(x,Q(2))):null; },
  w:(x,p)=>W3_r13eng7(qd(Q(p.C),qm(x,Q(2))),[['the whole window is given, not half',qd(Q(p.C),x)],['half the cycle is given',Q(p.C/2)],['the stations are doubled and divided by the cycle',qd(qm(x,Q(2)),Q(p.C))]]),
  ln:(x,p,r)=>p.C+' ÷ '+qs(x)+' ÷ 2 = '+r});
sd('13·eng7.stations','13·eng7','stations on a shared line',()=>pick([2,3,4,5,6,10,12]));
//@st
const OK_r13eng7=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],watts:[-6,9],seconds:[-9,0],pascals:[-3,9]};
  const w0=String(u).split(' ')[0];
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r13eng7=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13eng7(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r13eng7=v=>{ const f=v.p/v.q, s=String(+f.toFixed(4)); return Math.abs(+s-f)<1e-12?s:qs(v); };
/* drift: the days two clocks run alone to the drift between them, the rate difference times the time */
T('13·eng7.drift','13·eng7','days','seconds','the drift technique',
  q=>{ const r=pk([Q(3),Q(2),Q(5),Q(1),Q(1,2),Q(4)].filter(r=>qf(q.v)<=400&&OK_r13eng7(qm(q.v,r),'seconds'))); return r?{r}:null; },
  p=>'that is how long a classroom clock runs alone since it last agreed with the hall clock, and it gains '+D_r13eng7(p.r)+' second'+(qe(p.r,Q(1))?'':'s')+' a day on it: find the drift, in seconds',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r13eng7(qm(x,p.r),'seconds',[[qd(x,p.r),'the days are divided by the gain'],[p.r,'one day’s gain is taken, as if the drift settled'],[qm(qm(x,p.r),Q(24)),'the gain is read as so many seconds an hour'],[qd(p.r,x),'the gain is divided by the days']]));
/* drift: the gap a store allows to the time between slips, the gap over the rate difference */
T('13·eng7.slip','13·eng7','microseconds','seconds','the drift technique',
  q=>{ const r=pk([Q(1),Q(2),Q(5),Q(1,2),Q(1,4),Q(10)].filter(r=>qf(q.v)<=5000&&OK_r13eng7(qd(q.v,r),'seconds')&&qf(qd(q.v,r))<=9999)); return r?{r}:null; },
  p=>'that is the gap a frame store allows between two exchanges whose clocks run alone, one gaining '+D_r13eng7(p.r)+' microsecond'+(qe(p.r,Q(1))?'':'s')+' each second on the other: find the time between slips, in seconds',
  (p,x)=>qd(x,p.r),
  (p,x)=>V_r13eng7(qd(x,p.r),'seconds',[[qm(x,p.r),'the gap is multiplied by the rate difference'],[qd(p.r,x),'the rate difference is divided by the gap'],[qd(x,qm(p.r,Q(1000000))),'the microseconds of the gap are turned into seconds, but not those of the rate'],[x,'the microseconds are read as seconds']]));
/* reset: a follower that halts at a mark each cycle drifts at most the rate difference times one cycle */
T('13·eng7.reset','13·eng7','hours','seconds','the reset technique',
  q=>{ const r=pk([4,2,3,6,5].filter(r=>qf(q.v)<=48&&OK_r13eng7(qm(q.v,Q(r)),'seconds'))); return r?{r}:null; },
  p=>'that is the cycle of a copy clock that runs a little fast on purpose, gaining '+p.r+' seconds an hour, and halts at a mark at the end of each cycle until the standard clock releases it: find the most it is ever off, in seconds',
  (p,x)=>qm(x,Q(p.r)),
  (p,x)=>V_r13eng7(qm(x,Q(p.r)),'seconds',[[Q(24*p.r),'the clock is taken to run a whole day alone'],[qd(x,Q(p.r)),'the cycle is divided by the gain'],[qm(x,Q(2*p.r)),'it is taken to be off both ways, fast and slow'],[Q(p.r),'one hour’s gain is taken, whatever the cycle']]));
//@src
S('13·eng7.s_clock','13·eng7','days','a clock left to run alone',()=>{ const n=pk([5,10,20,30,60,90]), w=pk(WHO); return {v:Q(n),story:w+' finds that a school clock at '+AT()+' has run alone for '+n+' days since it was last set.'}; });
S('13·eng7.s_store','13·eng7','microseconds','a frame store between exchanges',()=>{ const n=pk([125,250,100,500,1000]), w=pk(WHO); return {v:Q(n),story:w+' reads the sheet of a buffer between two telephone exchanges at '+AT()+': it holds '+n.toLocaleString('en-US')+' microseconds of frames.'}; });

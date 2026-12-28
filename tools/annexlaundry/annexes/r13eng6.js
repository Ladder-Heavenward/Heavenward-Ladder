/* 13·eng6 How Long Should a Delay Be? (engineering, rung 13). Techniques: timing-store, count, inverse-wait, duration.
   Numbers only from the page: a store of 3 mL leaking 0.05 mL a second, 60 s; rate and trip level both × 5/4, the same wait; staged
   waits 4 + 10 + 6 = 20 s, a beat of 2 a second, 40 beats; a relay storing heat to a trip at 600 J, shedding 50 W, t = 600 ÷ (P − 50),
   100 W 12 s, 350 W 2 s, 50 W or less never. Other stores, rates, beats, trip levels and sheds are cases.
   No link: the duration technique sets a trip level between short events and long ones, and the page gives no amounts for it.
   No new units. */
//@st
const OK_r13eng6=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],watts:[-6,9],seconds:[-9,0],pascals:[-3,9]};
  const w0=String(u).split(' ')[0];
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r13eng6=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13eng6(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r13eng6=v=>{ const f=v.p/v.q, s=String(+f.toFixed(4)); return Math.abs(+s-f)<1e-12?s:qs(v); };
const SUB_r13eng6=(a,b)=>qa(a,qn(b));
/* timing-store: the amount a store leaks to its trip level to the wait, the amount over the rate */
T('13·eng6.store','13·eng6','millilitres','seconds','the timing-store technique',
  q=>{ const r=pk([Q(1,20),Q(1,10),Q(1,4),Q(1,2),Q(1,5),Q(1,40)].filter(r=>qf(q.v)<=500&&OK_r13eng6(qd(q.v,r),'seconds')&&qf(qd(q.v,r))<=3600)); return r?{r}:null; },
  p=>'that is the amount a timing store must leak to reach its trip level, and it leaks a steady '+D_r13eng6(p.r)+' mL a second: find the delay, in seconds',
  (p,x)=>qd(x,p.r),
  (p,x)=>V_r13eng6(qd(x,p.r),'seconds',[[qm(x,p.r),'the amount is multiplied by the rate, and the units fail'],[qd(p.r,x),'the rate is divided by the amount'],[x,'the millilitres are read as seconds'],[qd(x,qm(p.r,Q(5,4))),'the rate is raised by 5/4 with a higher supply while the trip level is left']]));
/* count: a cycle's length to the count a beat timer trips at, the time times the beat rate */
T('13·eng6.beats','13·eng6','seconds','beats','the count technique',
  q=>{ const b=pk([2,4,5,10,50].filter(b=>qf(q.v)<=1000&&q.v.q===1&&qm(q.v,Q(b)).p<=20000)); return b?{b}:null; },
  p=>'that is the length of a machine’s whole timed cycle, made by a beat timer that counts the beats of a steady source giving '+p.b+' beats a second and acts at a set count: find the count it must be set to, in beats',
  (p,x)=>qm(x,Q(p.b)),
  (p,x)=>V_r13eng6(qm(x,Q(p.b)),'beats',[[qd(x,Q(p.b)),'the time is divided by the beat rate'],[qa(x,Q(p.b)),'the beat rate is added to the time'],[x,'one beat a second is taken'],[qd(Q(p.b),x),'the beat rate is divided by the time']]));
/* inverse-wait: the load on a relay to its wait, the trip level over the load less the heat it sheds */
T('13·eng6.trip','13·eng6','watts','seconds','the inverse-wait technique',
  (q,c)=>{ const cs=[]; [[600,50],[1200,50],[600,100],[300,20],[1000,100],[2400,200]].forEach(([E,S])=>{ if(qlt_r13eng6(Q(S),q.v)&&qf(q.v)<=5000){ const t=qd(Q(E),SUB_r13eng6(q.v,Q(S))); if(OK_r13eng6(t,'seconds')&&qf(t)<=600) cs.push({E,S}); } }); return cs.length?pk(cs):null; },
  p=>'that is the load on a motor’s thermal relay, whose store sheds '+p.S+' watts and trips when '+p.E.toLocaleString('en-US')+' joules are stored, so it fills at the load less what it sheds: find how long the load runs before it trips, in seconds',
  (p,x)=>qd(Q(p.E),SUB_r13eng6(x,Q(p.S))),
  (p,x)=>V_r13eng6(qd(Q(p.E),SUB_r13eng6(x,Q(p.S))),'seconds',[[qd(Q(p.E),x),'the heat shed is forgotten'],[qd(Q(p.E),qa(x,Q(p.S))),'the heat shed is added to the load'],[qd(SUB_r13eng6(x,Q(p.S)),Q(p.E)),'the rate is divided by the trip level'],[qd(SUB_r13eng6(Q(p.E),Q(p.S)),x),'the shed is taken off the trip level instead of the load']]));
const qlt_r13eng6=(a,b)=>a.p*b.q<b.p*a.q;
//@src
S('13·eng6.s_store','13·eng6','millilitres','a porch light’s timing store',()=>{ const c=pk([[Q(3),'3'],[Q(6),'6'],[Q(2),'2'],[Q(5),'5'],[Q(3,2),'1.5']]), w=pk(WHO); return {v:c[0],story:w+' sets the timing store of a porch light at '+AT()+' so it must leak '+c[1]+' mL to reach its trip level.'}; });
S('13·eng6.s_load','13·eng6','watts','a motor overloaded',()=>{ const n=pk([100,150,200,350,650,1250]), w=pk(WHO); return {v:Q(n),story:w+' finds a saw motor overloaded at '+AT()+': '+n.toLocaleString('en-US')+' watts pour into its thermal relay.'}; });

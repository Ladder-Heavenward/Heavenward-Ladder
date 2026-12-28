/* 17·elec Which Fuse Blows First? (electrical engineering, rung 17). Techniques: fuse, grading, try-again, gap, clamp.
   Numbers only from the page: melting figures 200 and 2,500 amps squared seconds, t = K/I² (a line of slope −2 on log-log paper);
   the grading margin 0.3 s and the time dial that multiplies every time; 80 of 100 faults pass at the first fast opening, 10 more at
   the second, 10 lasting; spark-over depends only on pressure times gap (101 kPa at sea level, about 70 up the mountain);
   surge energy V·I₀·τ (36,000 V, 10,000 A, 20 millionths of a second: 7,200 J) and a cable's ½CV² (1 µF at 36,000 V: about 650 J).
   Other K values, margins, dials, pressures and time constants are cases.
   No link: the standard relay curve (powers 0.02) and the clamp's 2 to the one over thirty never come out exact; the spark-over
   voltage V = Bx/(ln Ax − K) needs a log of a non-power; the arc-fault breaker reads a shape, not an amount. */
//@nl
const W3_r17elec=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* fuse: two fuse lines of slope −2 are parallel, so the nearer melts sooner by the ratio of the melting figures at every current */
nl('17·elec.factor',{cite:'the fuse technique',mk:()=>({k:pick([2,4,5,10,20,50,100,200,250])}),
  say:(p,x,nm)=>'two fuses lie on one line to a fault; the next one up has a melting figure of '+nm+' amps squared seconds and the nearer one '+p.k+'; on log-log paper both are lines of slope −2: give the factor by which the nearer melts sooner at every fault current',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n<=99999&&qd(x,Q(p.k)).q<=12&&qd(x,Q(p.k)).p<=999?qd(x,Q(p.k)):null; },
  w:(x,p)=>W3_r17elec(qd(x,Q(p.k)),[['the figures are taken the other way up',qd(Q(p.k),x)],['the factor is squared, as if the slope −2 entered twice',qm(qd(x,Q(p.k)),qd(x,Q(p.k)))],['the figures are taken away, not divided',qsub(x,Q(p.k))],['the factor is halved for the slope of −2',qd(x,Q(2*p.k))]]),
  ln:(x,p,r)=>'t = K/I² at the same I, so the factor is K₂/K₁ = '+qs(x)+' ÷ '+p.k+' = '+r});
/* fuse: on a line of slope −2, a current n times as large melts the fuse in 1/n² of the time */
nl('17·elec.times',{cite:'the fuse technique',mk:()=>({}),
  say:(p,x,nm)=>'a fault draws '+nm+' times the current of another through the same fuse, and the fuse melts when the current squared times the time reaches its melting figure: give the factor by which its melting time is divided',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=31?Q(n*n):null; },
  w:x=>{ const n=wh(x); return W3_r17elec(Q(n*n),[['the time is taken to fall in step with the current, slope −1',Q(n)],['the square is read as twice the current',Q(2*n)],['the current is cubed',n<=9?Q(n*n*n):null],['one is taken off the square, as on the steep foot of the curve',Q(n*n-1)]]); },
  ln:(x,p,r)=>'I²t fixed, so t falls as I²: '+qs(x)+'² = '+r});
/* try-again: of n faults, 8 in 10 pass at the first fast opening and 1 in 10 more at the second; the rest are lasting */
nl('17·elec.lasting',{cite:'the try-again technique',mk:()=>({}),
  say:(p,x,nm)=>'a country line has '+nm+' faults in a year; eight in ten pass at the switch’s first fast opening and one in ten more at the second: give how many are lasting faults, left for the slow shots',
  f:x=>{ const n=wh(x); return n&&n>=10&&n%10===0&&n<=9990?Q(n/10):null; },
  w:x=>{ const n=wh(x); return W3_r17elec(Q(n/10),[['the faults cleared at the first opening are counted',Q(n*8/10)],['the second fast opening is forgotten',Q(n*2/10)],['every passing fault is counted',Q(n*9/10)]]); },
  ln:(x,p,r)=>'lasting = '+qs(x)+' × (1 − 8/10 − 1/10) = '+qs(x)+' ÷ 10 = '+r});
/* try-again: a switch that opens n times in all on a lasting fault closes again one time fewer, then locks out */
nl('17·elec.shots',{cite:'the try-again technique',mk:()=>({}),
  say:(p,x,nm)=>'a try-again switch on a main line meets a lasting fault and opens '+nm+' times in all before it locks out: give how many times it closed again',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=8?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W3_r17elec(Q(n-1),[['every opening is taken to be followed by a closing',Q(n)],['the lock-out is counted as one more closing',Q(n+1)],['only the fast shots are counted, half of them',n%2===0&&n>2?Q(n/2):null],['each opening and closing are counted as two',Q(2*n)]]); },
  ln:(x,p,r)=>'it closes after every opening but the last: '+qs(x)+' − 1 = '+r});
/* gap: the spark-over voltage depends only on the pressure-gap figure, pressure in kilopascals times gap in centimetres */
nl('17·elec.pd',{cite:'the gap technique',mk:()=>({p:pick([100,70,80,50,40])}),
  say:(p,x,nm)=>'two tracks are '+nm+' millimetres apart in air at '+p.p+' kilopascals; the voltage that sparks across depends only on the pressure times the gap: give the pressure-gap figure in kilopascals times centimetres',
  f:(x,p)=>qpos(x)&&qlt(x,Q(21))?qm(x,Q(p.p,10)):null,
  w:(x,p)=>W3_r17elec(qm(x,Q(p.p,10)),[['the gap is left in millimetres',qm(x,Q(p.p))],['the gap is turned to centimetres the wrong way',qm(x,Q(p.p*10))],['the pressure is divided by the gap',qd(Q(p.p,10),x)]]),
  ln:(x,p,r)=>p.p+' kPa × '+qs(x)+' mm ÷ 10 = '+r});
sd('17·elec.counts','17·elec','counts of faults, shots and fuse figures',()=>pick([pick([2,3,4,5,6,10,12]),pick([10,20,50,100,200,300]),pick([400,500,800,1000,2500]),pick([1,2,3,4,5])]));
//@st
const OK_r17elec=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)/.exec(String(u||'')), T=BigInt(10); if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    if(nice(v)&&v.q===1&&v.p>99999) return false;
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return nice(v)&&v.p<=60000; };
const V_r17elec=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17elec(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* fuse: amps of fault current to seconds to melt, t = K/I² */
T('17·elec.fuse','17·elec','amps','seconds','the fuse technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>50000) return null; const I2=qm(q.v,q.v); const K=pk([1,4,10,50,200,800,1250,2500,5000,20000].filter(K=>{ const r=qd(Q(K),I2); return qf(r)<=1&&OK_r17elec(r,'seconds')&&V_r17elec(r,'seconds',[[qd(Q(K),q.v),''],[qd(I2,Q(K)),''],[qd(Q(K),qm(q.v,Q(2))),''],[qd(Q(2*K),I2),'']]).length>=3; })); return K?{K}:null; },
  p=>'that is the current a short fault draws through a fuse whose melting figure, the current squared times the time it can take, is '+p.K.toLocaleString('en-US')+' amps squared seconds; in so short a fault no heat escapes: find the time it takes to melt, in seconds',
  (p,x)=>qd(Q(p.K),qm(x,x)),
  (p,x)=>V_r17elec(qd(Q(p.K),qm(x,x)),'seconds',[[qd(Q(p.K),x),'the current is not squared'],[qd(qm(x,x),Q(p.K)),'the melting figure is divided into the current squared, the wrong way up'],[qd(Q(p.K),qm(x,Q(2))),'the current is doubled instead of squared'],[qd(Q(2*p.K),qm(x,x)),'the figure is doubled for the slope of −2']]));
/* grading: the relay one step up waits the nearer relay's time plus a margin */
T('17·elec.wait','17·elec','seconds','seconds','the grading technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>20) return null; const m=pk([Q(3,10),Q(2,5),Q(1,4)].filter(m=>OK_r17elec(qa(q.v,m),'seconds')&&V_r17elec(qa(q.v,m),'seconds',[[qm(q.v,m),''],[m,''],[qa(q.v,qm(m,Q(2))),''],[qa(q.v,Q(1)),'']]).length>=3)); return m?{m}:null; },
  p=>'that is the time the relay nearer a fault takes to open its breaker at the largest fault current; the relay one step up the line must wait that time plus a margin of '+qs(p.m)+' seconds for the breaker and for errors: find the time it must take, in seconds',
  (p,x)=>qa(x,p.m),
  (p,x)=>V_r17elec(qa(x,p.m),'seconds',[[qm(x,p.m),'the margin is multiplied in, not added'],[p.m,'the margin alone is taken for the time'],[qa(x,qm(p.m,Q(2))),'the margin is added once for each relay'],[qa(x,Q(1)),'a whole second is added for the margin']]),{par:1});
/* grading: turning the time dial multiplies every time on the curve by the dial */
T('17·elec.dial','17·elec','seconds','seconds','the grading technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>30) return null; const T0=pk([Q(1,10),Q(1,5),Q(1,2),Q(3,10),Q(2,5)].filter(T0=>OK_r17elec(qm(q.v,T0),'seconds')&&V_r17elec(qm(q.v,T0),'seconds',[[qd(q.v,T0),''],[qa(q.v,T0),''],[q.v,''],[qm(q.v,qm(T0,T0)),'']]).length>=3)); return T0?{T:T0}:null; },
  p=>'that is the time a relay on the standard curve takes at some fault current with its time dial at 1; the dial is turned to '+qs(p.T)+', which multiplies every time on the curve by the dial and slides the whole curve along on log paper without changing its shape: find the new time, in seconds',
  (p,x)=>qm(x,p.T),
  (p,x)=>V_r17elec(qm(x,p.T),'seconds',[[qd(x,p.T),'the time is divided by the dial'],[qa(x,p.T),'the dial is added to the time'],[x,'the dial is taken to change the curve’s shape, not this time'],[qm(x,qm(p.T,p.T)),'the dial is applied twice']]));
/* gap: millimetres of clearance at 100 kPa to the clearance with the same pressure-gap figure at a lower pressure */
T('17·elec.wide','17·elec','millimetres','millimetres','the gap technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>50||qf(q.v)<0.5) return null; const P=pk([50,70,80,40].filter(P=>{ const r=qm(q.v,Q(100,P)); return OK_r17elec(r,'millimetres')&&V_r17elec(r,'millimetres',[[qm(q.v,Q(P,100)),''],[q.v,''],[qm(q.v,Q(200-P,100)),'']]).length>=3; })); return P?{P}:null; },
  p=>'that is a clearance between two tracks that stands its voltage in air at 100 kilopascals, on the wide side of the least point; the spark-over voltage depends only on the pressure times the gap, and the board must work where the pressure is '+p.P+' kilopascals: find the clearance that keeps the same pressure-gap figure there, in millimetres',
  (p,x)=>qm(x,Q(100,p.P)),
  (p,x)=>V_r17elec(qm(x,Q(100,p.P)),'millimetres',[[qm(x,Q(p.P,100)),'the gap is narrowed by the pressure ratio, not widened'],[x,'the clearance chosen at sea level is kept'],[qm(x,Q(200-p.P,100)),'the gap is widened only by the drop in pressure as a share']]));
/* clamp: amps of peak surge current to joules the clamp swallows, V·I₀·τ */
T('17·elec.surge','17·elec','amps','joules','the clamp technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>100000) return null; const C=pk([[36000,20],[36000,10],[30000,50],[20000,20],[40000,25]].filter(([V,t])=>{ const r=qm(q.v,Q(V*t,1000000)); return qf(r)<=99999&&OK_r17elec(r,'joules')&&V_r17elec(r,'joules',[[qd(r,Q(2)),''],[qm(q.v,Q(t,1000000)),''],[qm(r,Q(2)),''],[qm(r,Q(1000)),'']]).length>=3; })); return C?{V:C[0],t:C[1]}:null; },
  p=>'that is the peak of a surge current through a clamp, falling as a decay curve with a time constant of '+p.t+' millionths of a second while the clamp holds about '+p.V.toLocaleString('en-US')+' volts; the area under the current out to forever is the peak times the time constant, and the energy is the clamp voltage times that area: find the energy in joules',
  (p,x)=>qm(x,Q(p.V*p.t,1000000)),
  (p,x)=>{ const r=qm(x,Q(p.V*p.t,1000000)); return V_r17elec(r,'joules',[[qd(r,Q(2)),'the decay curve is taken as a triangle, half the area'],[qm(x,Q(p.t,1000000)),'the clamp voltage is left out, giving a charge'],[qm(r,Q(2)),'the area under the curve is doubled'],[qm(r,Q(1000)),'millionths of a second are read as thousandths']]); });
/* clamp: volts on a charged cable to the joules it lets out through the clamp, ½CV² */
T('17·elec.cable','17·elec','volts','joules','the clamp technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>100000) return null; const C0=pk([Q(1),Q(2),Q(1,2),Q(4)].filter(C0=>{ const r=qm(qm(C0,Q(1,2000000)),qm(q.v,q.v)); return qf(r)<=99999&&OK_r17elec(r,'joules')&&V_r17elec(r,'joules',[[qm(r,Q(2)),''],[qm(qm(C0,Q(1,2000000)),q.v),''],[qd(r,Q(2)),''],[qm(r,Q(1000)),'']]).length>=3; })); return C0?{C:C0}:null; },
  p=>'that is the voltage a cable of '+qs(p.C)+' microfarads is charged to, and it is let out through the clamp; it stores half its capacitance times its voltage squared: find the energy it adds, in joules',
  (p,x)=>qm(qm(p.C,Q(1,2000000)),qm(x,x)),
  (p,x)=>{ const r=qm(qm(p.C,Q(1,2000000)),qm(x,x)); return V_r17elec(r,'joules',[[qm(r,Q(2)),'the half is left out'],[qm(qm(p.C,Q(1,2000000)),x),'the voltage is not squared'],[qd(r,Q(2)),'the half is taken twice'],[qm(r,Q(1000)),'microfarads are read as millifarads']]); });
//@src
S('17·elec.s_fault','17·elec','amps','a fault on a socket circuit',()=>{ const n=pk([250,500,1000,2000,4000,5000]), w=pk(WHO); return {v:Q(n),story:w+' works out the current a fault on a drill’s cable draws at '+AT()+': '+n.toLocaleString('en-US')+' amps.'}; });
S('17·elec.s_gap','17·elec','millimetres','a clearance on a board',()=>{ const n=pk([1,2,3,4,5,8]), w=pk(WHO); return {v:Q(n),story:w+' lays out a circuit board at '+AT()+' with '+n+' mm of air between two tracks.'}; });

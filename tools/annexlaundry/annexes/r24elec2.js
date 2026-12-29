/* 24·elec2 How Does a Circuit Count Time? (electrical engineering, rung 24). Techniques: filling-rate, time-constant, level-wait,
   emptying, one-wait, blinker. Live already: time-constant (24·elec2.tau), one-wait (.wait), emptying (.halve). Added here: filling-rate,
   level-wait and blinker. Numbers only from the page: the current (V − v)/R and the gap falling at g/RC; the wait RC ln(start gap over
   end gap), so a gap that halves takes RC ln 2 and one that falls to an eighth three times that; from a third to two thirds the gap
   halves; a blinker repeats every 2RC ln 2. Logs are kept as whole numbers of halving times, so every answer is exact; resistors,
   gaps and leg times are made-up cases. */
//@nl
const W_r24elec2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* filling-rate: the gap to the supply over RC is how fast the capacitor's voltage climbs */
nl('24·elec2.rate',{cite:'the filling-rate technique',mk:()=>({t:pick([Q(1,2),Q(1),Q(2),Q(4),Q(5),Q(1,4)])}),
  say:(p,x,nm)=>'a capacitor fed through a resistor stands '+nm+' volts short of its supply, and RC is '+qs(p.t)+(qe(p.t,Q(1))?' second':' seconds')+'; give how fast its voltage climbs now, in volts a second',
  f:(x,p)=>qpos(x)&&x.p<=200?qd(x,p.t):null,
  w:(x,p)=>W_r24elec2(qd(x,p.t),[['the gap is multiplied by RC',qm(x,p.t)],['the climb is taken as 63% of the gap each RC',qd(qm(x,Q(63,100)),p.t)],['the gap is taken to fall by half each RC',qd(x,qm(p.t,Q(2)))],['RC is left out',x]]),
  ln:(x,p,r)=>'rate = gap ÷ RC = '+qs(x)+' ÷ '+qs(p.t)+' = '+r});
/* level-wait: a gap that must fall to 1/n of its start takes log₂ n halving times */
nl('24·elec2.halvings',{cite:'the level-wait technique',mk:()=>({}),
  say:(p,x,nm)=>'a capacitor filling through a resistor must close its gap to the supply until the gap is its starting size divided by '+nm+'; give how many halving times, each RC ln 2, the wait takes',
  f:x=>{ const n=wh(x); if(!n||n<2||n>1024||(n&(n-1))!==0) return null; let k=0; while((1<<k)<n) k++; return Q(k); },
  w:x=>{ const n=wh(x); let k=0; while((1<<k)<n) k++; return W_r24elec2(Q(k),[['the wait is taken in proportion to the gap ratio',Q(n/2)],['the starting gap is counted as a halving too',Q(k+1)],['the ratio less one is taken, as if each step closed one part',Q(n-1)],['one halving is lost at the start',Q(k-1)]]); },
  ln:(x,p,r)=>'1/'+qs(x)+' = (1/2) to the power '+r+', so '+r+' halving times'});
sd('24·elec2.gaps','24·elec2','gaps to the supply in volts and gap ratios',()=>pick([pick([1,2,3,4,5,6,8,9,10,12]),pick([2,4,8,16,32,64])]));
//@st
const SI_r24elec2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24elec2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24elec2(v);
const V_r24elec2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24elec2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* filling-rate: the gap across the resistor to the current filling the capacitor, (V − v)/R */
T('24·elec2.current','24·elec2','volts','milliamps','the filling-rate technique',
  q=>{ const R=pk([1,2,4,5,10,20].filter(R=>qf(q.v)<=50&&OK_r24elec2(qd(q.v,Q(R))))); return R?{R}:null; },
  p=>'that is how far a capacitor stands short of the supply that fills it through a resistor of '+p.R+' kilohms; the resistor has the supply on one side and the capacitor on the other, so that gap lies across it: find the current filling the capacitor now, in milliamps',
  (p,x)=>qd(x,Q(p.R)),
  (p,x)=>V_r24elec2(qd(x,Q(p.R)),[[qm(x,Q(p.R)),'the gap is multiplied by the resistance'],[qd(x,Q(2*p.R)),'the current is taken as the average over the filling'],[qd(x,Q(1000*p.R)),'the kilohms are read as ohms, giving amps written as milliamps']]));
/* level-wait: one halving time RC ln 2 to the wait between two levels, a whole number of halvings */
T('24·elec2.level','24·elec2','milliseconds','milliseconds','the level-wait technique',
  q=>{ const o=pk([['empty','three quarters of the supply',2,Q(3,4),4],['empty','seven eighths of the supply',3,Q(7,8),8],['half the supply','seven eighths of it',2,Q(3,8),4],['three quarters of the supply','fifteen sixteenths of it',2,Q(3,16),4]].filter(o=>OK_r24elec2(qm(q.v,Q(o[2]))))); return o?{a:o[0],b:o[1],k:o[2],d:o[3],g:o[4]}:null; },
  p=>'that is the time in which the gap between a filling capacitor and its supply halves, RC ln 2; the capacitor climbs from '+p.a+' to '+p.b+', so its gap falls to one '+(p.g===4?'quarter':'eighth')+' of what it was: find the wait in milliseconds',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r24elec2(qm(x,Q(p.k)),[[qm(x,qm(p.d,Q(2))),'the wait is taken in proportion to the voltage gained'],[qm(x,Q(p.g)),'the gap ratio is used without its logarithm'],[qm(x,Q(p.k+1)),'the starting gap is counted as a halving too'],[qm(x,Q(p.k,2)),'each halving is taken as half a halving time']]));
/* blinker: one leg (a third to two thirds, RC ln 2) to how often the output repeats, once each two legs */
T('24·elec2.blink','24·elec2','milliseconds','hertz','the blinker technique',
  (q,c)=>{ const v=qd(Q(500),q.v); return qf(q.v)>=5&&qf(q.v)<=5000&&OK_r24elec2(v)?{}:null; },
  ()=>'that is how long a blinker’s capacitor takes to fill from a third of the supply to two thirds; it then empties through the same resistor from two thirds to a third, a leg of the same length, and round again: find how many times a second the output repeats, in hertz',
  (p,x)=>qd(Q(500),x),
  (p,x)=>V_r24elec2(qd(Q(500),x),[[qd(Q(1000),x),'one leg is taken as the whole round'],[qd(Q(1000),qm(x,Q(3))),'the round is taken as three legs, one for each third of the supply'],[qd(Q(250),x),'each leg is counted twice'],[qd(x,Q(500)),'the round is turned over']]));
//@src
S('24·elec2.s_leg','24·elec2','milliseconds','a blinking lamp',()=>{ const n=pk([50,100,125,250,500]), w=pk(WHO); return {v:Q(n),story:w+' times a blinking lamp on a model at '+AT()+': its capacitor climbs from a third of the supply to two thirds in '+n+' milliseconds.'}; });

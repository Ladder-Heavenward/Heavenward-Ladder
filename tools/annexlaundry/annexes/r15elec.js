/* 15·elec How Does a Charger Turn a High Voltage Into a Low One? (electronics, rung 15). Techniques: duty-average, coil-current (rise and
   fall), ripple, step-up. Numbers only from the page: 20 V in, 5 V out, D = 0.25, T = 2 µs at 500,000 a second; 15 V across a 10 µH coil
   for 0.5 µs gives 0.75 A; at 1 MHz the ripple halves to 0.375 A; step-up V_in/(1 − D), 5 V to 12 V at D = 7/12.
   Other duties, coils and on-times are made-up cases. All techniques linked; no number links (every amount has a unit). */
//@st
const SI_r15elec=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r15elec=v=>nice(v)&&SI_r15elec(v);
const V_r15elec=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r15elec(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const S_r15elec=(a,b)=>qa(a,qn(b));
/* duty-average: the input volts to the smoothed output of a step-down switch on for the share D of each cycle */
T('15·elec.buck','15·elec','volts','volts','the duty-average technique',
  (q,c)=>{ if(qf(q.v)>1000) return null; const D=pk([Q(1,4),Q(1,2),Q(1,3),Q(3,4),Q(2,5),Q(1,5),Q(3,5)].filter(D=>OK_r15elec(qm(q.v,D)))); return D?{D}:null; },
  p=>'that is the input to a step-down charger whose switch is on for '+qs(p.D)+' of each cycle and off for the rest, and a coil and a store of charge smooth the rectangles to their average: find the output in volts',
  (p,x)=>qm(x,p.D),
  (p,x)=>V_r15elec(qm(x,p.D),[[qd(x,p.D),'the input is divided by the duty, as if the step-down stepped up'],[qd(x,S_r15elec(Q(1),p.D)),'the step-up rule, the input over 1 − D, is used'],[qm(x,S_r15elec(Q(1),p.D)),'the off share is taken for the on share'],[S_r15elec(x,qm(x,p.D)),'the drop the switch is thought to burn is given']]));
/* step-up: the input volts to the output of a step-up, V_in/(1 − D) */
T('15·elec.boost','15·elec','volts','volts','the step-up technique',
  (q,c)=>{ if(qf(q.v)>200) return null; const D=pk([Q(1,2),Q(1,3),Q(2,3),Q(3,4),Q(1,4),Q(3,5),Q(2,5),Q(7,12)].filter(D=>OK_r15elec(qd(q.v,S_r15elec(Q(1),D))))); return D?{D}:null; },
  p=>'that is the input to a step-up, the coil first, then a switch to ground, then a one-way valve to the output, its switch on for '+qs(p.D)+' of each cycle; the coil’s voltage must average to nothing over a cycle: find the output in volts',
  (p,x)=>qd(x,S_r15elec(Q(1),p.D)),
  (p,x)=>V_r15elec(qd(x,S_r15elec(Q(1),p.D)),[[qm(x,p.D),'the step-down rule, D times the input, is used'],[qd(x,p.D),'the input is divided by the on share, not the off share'],[qm(x,qa(Q(1),p.D)),'the input is raised by the share D'],[qm(x,S_r15elec(Q(1),p.D)),'the off share is multiplied in, not divided']]));
/* coil-current: the volts across a coil to the rise of its current, the area of voltage over the on-time, over L */
T('15·elec.rise','15·elec','volts','amps','the coil-current technique',
  (q,c)=>{ if(qf(q.v)>400) return null; const k=pk([[Q(1,2),10],[Q(1,2),5],[Q(1),10],[Q(2),20],[Q(1),22],[Q(3,2),10],[Q(1,4),5],[Q(1,2),20],[Q(3,4),15]].filter(([t,L])=>{ const v=qd(qm(q.v,t),Q(L)); return OK_r15elec(v)&&qf(v)<=50; })); return k?{t:k[0],L:k[1]}:null; },
  p=>'that is the voltage across a '+p.L+' µH coil while a charger’s switch is on, for '+qs(p.t)+' µs each cycle; the change in a coil’s current is the area of the voltage across it over the time, divided by L: find the rise in amps',
  (p,x)=>qd(qm(x,p.t),Q(p.L)),
  (p,x)=>V_r15elec(qd(qm(x,p.t),Q(p.L)),[[qm(x,p.t),'the coil’s size L is left out'],[qd(x,Q(p.L)),'the on-time is left out, as if the voltage gave the current'],[qd(x,qm(p.t,Q(p.L))),'the on-time is divided by, not multiplied'],[qm(qm(x,p.t),Q(p.L)),'L multiplies the area instead of dividing it']]));
/* ripple: amps of ripple to the ripple at a switching speed k times faster, in proportion to the cycle time */
T('15·elec.ripple','15·elec','amps','amps','the ripple technique',
  (q,c)=>{ if(qf(q.v)>100) return null; const k=pk([2,3,4,5].filter(k=>OK_r15elec(qd(q.v,Q(k))))); return k?{k}:null; },
  p=>'that is the ripple, the wobble on a step-down charger’s coil current; it is switched '+p.k+' times as fast with the same coil, duty and voltages, and the ripple goes as the cycle time: find the new ripple in amps',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r15elec(qd(x,Q(p.k)),[[qm(x,Q(p.k)),'faster switching is taken to give more ripple'],[qd(x,Q(p.k*p.k)),'the ripple is taken to go as the cycle time squared'],[qm(x,qd(Q(p.k-1),Q(p.k))),'only the time saved is taken off']]));
/* duty-average: a cycle time in microseconds to the switch's on-time, D·T */
T('15·elec.ontime','15·elec','microseconds','microseconds','the duty-average technique',
  (q,c)=>{ if(qf(q.v)>1000) return null; const D=pk([Q(1,4),Q(1,2),Q(3,4),Q(2,5),Q(3,5),Q(1,5)].filter(D=>OK_r15elec(qm(q.v,D)))); return D?{D}:null; },
  p=>'that is one cycle of a charger’s switch, which is on for '+qs(p.D)+' of each cycle so that the output averages to '+qs(p.D)+' of the input: find the on-time in microseconds',
  (p,x)=>qm(x,p.D),
  (p,x)=>V_r15elec(qm(x,p.D),[[qm(x,S_r15elec(Q(1),p.D)),'the off-time is given'],[qd(x,p.D),'the cycle is divided by the duty'],[qm(x,qm(p.D,Q(2))),'the duty is counted twice, once for the rise and once for the fall']]));
//@src
S('15·elec.s_in','15·elec','volts','the voltage inside a charger',()=>{ const n=pk([12,20,24,48,10,36]), w=pk(WHO); return {v:Q(n),story:w+' opens a laptop charger at '+AT()+' and reads '+n+' volts on its inside rail.'}; });
S('15·elec.s_cyc','15·elec','microseconds','a switch’s cycle',()=>{ const n=pk([2,4,5,10,8,20]), w=pk(WHO); return {v:Q(n),story:w+' watches a charger’s switch on a scope at '+AT()+': each cycle lasts '+n+' microseconds.'}; });

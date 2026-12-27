/* 9·meas6 How Does a Meter Read Current and Voltage? (measuring instruments, rung 9). Techniques: moving-coil, bypass-block,
   multimeter, joining-in, two-meter, clamp.
   Numbers only from the page: a movement 90° at 1 mA; blocks 1000 A and 100 A at 75 mV (50 mV and 75 mV the common ratings);
   ranges 2 V a tenth, 20 V a hundredth, 200 V a thousandth to a 200 mV converter; a 10 MΩ voltage meter, a source of 0.5 MΩ;
   a loop of 15 Ω with a meter of 1.5 Ω; the dividing line √(R_A R_V); a clamp winding of 1000 turns, a wire looped 5 times.
   Other full scales, ratings, sources, meters and turns are made-up cases. No new units.
   All techniques linked. */
//@nl
const W_r09meas6=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* clamp: a small current looped n times through the jaws reads n times; divide by the turns */
nl('9·meas6.loop',{cite:'the clamp technique',mk:()=>({n:pick([2,3,4,5,6,8,10])}),
  say:(p,x,nm)=>'a clamp meter reads '+nm+' amps with a thin wire looped through its jaws '+p.n+' times; give the current in the wire, in amps',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1000))?qd(x,Q(p.n)):null,
  w:(x,p)=>W_r09meas6(qd(x,Q(p.n)),[['the reading is multiplied by the turns, not divided',qm(x,Q(p.n))],['the reading is taken as the wire’s current',x],['the gaps between the loops are counted, one fewer than the turns',qd(x,Q(p.n-1))],['the reading is halved for the out and back of each loop',qd(x,Q(2*p.n))]]),
  ln:(x,p,r)=>'current = reading ÷ turns = '+qs(x)+' ÷ '+p.n+' = '+r});
sd('9·meas6.reads','9·meas6','clamp readings in amps',()=>pick([2,3,4,6,8,10,12,15,20,24,30,40,60]));
//@st
const F_r09meas6=a=>a.p/a.q, qsub_r09meas6=(a,b)=>qa(a,qn(b));
const V_r09meas6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r09meas6(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const RT_r09meas6=v=>{ const s=n=>{ const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; }, a=s(v.p), b=s(v.q); return a!==null&&b!==null?Q(a,b):null; };
/* moving-coil: milliamps through a movement to the needle's angle, a straight line through 0, 90° at full scale */
T('9·meas6.angle','9·meas6','milliamps','degrees of angle','the moving-coil technique',
  q=>{ const F=pk([1,2,5,10,20,50,100].filter(F=>F_r09meas6(q.v)<=F&&nice(qm(q.v,Q(90,F))))); return F?{F}:null; },
  p=>'that is the current through a moving-coil meter that swings fully across 90 degrees at '+p.F+' mA, and its angle is a straight line through 0 in the current: find the needle’s angle in degrees',
  (p,x)=>qm(x,Q(90,p.F)),
  (p,x)=>V_r09meas6(qm(x,Q(90,p.F)),[[qd(x,Q(p.F)),'the share of full scale is given, not the angle'],[qm(x,Q(180,p.F)),'the full sweep is taken as 180 degrees'],[qm(x,Q(90*p.F)),'the current is multiplied by the full scale, not divided'],[qsub_r09meas6(Q(90),qm(x,Q(90,p.F))),'the angle is read from the full-scale end']]));
/* bypass-block: amps through a block rated A amps at m millivolts to the millivolts across its small screws */
T('9·meas6.block','9·meas6','amps','millivolts','the bypass-block technique',
  q=>{ const c=pk([[1000,75],[100,75],[500,50],[200,50],[300,75],[50,75]].filter(([A,m])=>F_r09meas6(q.v)<=A&&nice(qm(q.v,Q(m,A))))); return c?{A:c[0],m:c[1]}:null; },
  p=>'that is the current through a bypass block rated '+p.A+' A at '+p.m+' mV, read on its small screws; the block’s resistance is its voltage over its current: find the millivolts across it',
  (p,x)=>qm(x,Q(p.m,p.A)),
  (p,x)=>V_r09meas6(qm(x,Q(p.m,p.A)),[[qm(x,Q(p.A,p.m)),'the rating is turned upside down'],[Q(p.m),'the rated voltage is read at any current'],[qm(x,Q(p.m,1000*p.A)),'the answer is left in volts'],[qm(x,Q(p.m,100)),'the block is taken as rated at 100 A']]));
/* bypass-block: amps through a block to the heat it gives, current times the voltage across it, I² R */
T('9·meas6.heat','9·meas6','amps','watts','the bypass-block technique',
  (q,c)=>{ const cs=[[1000,75],[100,75],[500,50],[200,50],[300,75],[50,75]].filter(([A,m])=>F_r09meas6(q.v)<=A&&nice(qm(qm(q.v,q.v),Q(m,1000*A)))); const k=pk(cs); return k?{A:k[0],m:k[1]}:null; },
  p=>'that is the current through a bypass block rated '+p.A+' A at '+p.m+' mV, so its resistance is '+p.m+' mV over '+p.A+' A; the heat it gives is the current times the voltage across it: find the heat in watts',
  (p,x)=>qm(qm(x,x),Q(p.m,1000*p.A)),
  (p,x)=>V_r09meas6(qm(qm(x,x),Q(p.m,1000*p.A)),[[qm(x,Q(p.m,1000)),'the rated voltage is used at this current'],[qm(qm(x,x),Q(p.m,p.A)),'the millivolts are not turned to volts'],[qm(x,Q(p.m,1000*p.A)),'the voltage across the block is given, not the heat'],[Q(p.m*p.A,1000),'the heat at the full rating is given']]));
/* multimeter: volts on a range to the millivolts the converter sees, the range's share passed on */
T('9·meas6.range','9·meas6','volts','millivolts','the multimeter technique',
  q=>{ const c=pk([[2,10,'a tenth'],[20,100,'a hundredth'],[200,1000,'a thousandth']].filter(([R,k])=>F_r09meas6(q.v)<=R&&(R===2||F_r09meas6(q.v)>R/10)&&nice(qm(q.v,Q(1000,k))))); return c?{R:c[0],k:c[1],s:c[2]}:null; },
  p=>'that is a voltage read on a multimeter’s '+p.R+' V range, whose divider string passes '+p.s+' of it on to a converter that reads up to 200 mV: find the millivolts at the converter',
  (p,x)=>qm(x,Q(1000,p.k)),
  (p,x)=>V_r09meas6(qm(x,Q(1000,p.k)),[[qd(x,Q(p.k)),'the share is taken but the answer is left in volts'],[qm(x,Q(1000)),'the share passed on is left out'],[qm(x,Q(1000*p.k)),'the voltage is multiplied by the range’s share the wrong way'],[qm(x,Q(100,p.k)),'a volt is taken as a hundred millivolts']]));
/* joining-in: a source's open volts to what a voltage meter reads, V · R_m ÷ (R_m + R_s) */
T('9·meas6.vread','9·meas6','volts','volts','the joining-in technique',
  q=>{ const c=pk([[10,'1/2',Q(1,2)],[10,'1',Q(1)],[10,'2',Q(2)],[10,'5',Q(5)],[10,'10',Q(10)],[1,'1',Q(1)]].filter(c=>nice(qm(q.v,qd(Q(c[0]),qa(Q(c[0]),c[2]))))&&F_r09meas6(q.v)<=1000)); return c?{Rm:c[0],t:c[1],Rs:c[2]}:null; },
  p=>'that is the open voltage of a source that, seen from two points, is one battery behind '+p.t+' megohm'+(p.t==='1'||p.t==='1/2'?'':'s')+'; a voltage meter of '+p.Rm+' megohm'+(p.Rm===1?'':'s')+' joined there reads the open voltage times its resistance over the sum of the two: find the reading in volts',
  (p,x)=>qm(x,qd(Q(p.Rm),qa(Q(p.Rm),p.Rs))),
  (p,x)=>{ const S=qa(Q(p.Rm),p.Rs); return V_r09meas6(qm(x,qd(Q(p.Rm),S)),[[x,'the meter is taken to change nothing'],[qm(x,qd(p.Rs,S)),'the source’s resistance is put on top'],[qm(x,qd(S,Q(p.Rm))),'the change is undone instead of made'],[qm(x,qd(Q(p.Rm),qa(Q(p.Rm),qm(p.Rs,Q(2))))),'the two resistors of the divider are added, not taken side by side']]); });
/* joining-in: the true milliamps in a loop to what a current meter reads, I · R_s ÷ (R_s + R_m) */
T('9·meas6.aread','9·meas6','milliamps','milliamps','the joining-in technique',
  q=>{ const c=pk([[15,'1.5',Q(3,2)],[10,'2',Q(2)],[5,'1',Q(1)],[20,'5',Q(5)],[9,'3',Q(3)],[3,'1',Q(1)]].filter(c=>nice(qm(q.v,qd(Q(c[0]),qa(Q(c[0]),c[2]))))&&F_r09meas6(q.v)<=5000)); return c?{Rs:c[0],t:c[1],Rm:c[2]}:null; },
  p=>'that is the current in a loop that is one battery behind '+p.Rs+' ohms; a current meter joined into it adds '+p.t+' ohm'+(p.t==='1'?'':'s')+' of bypass, fuse and leads, so it reads the true current times the source’s resistance over the sum: find the reading in milliamps',
  (p,x)=>qm(x,qd(Q(p.Rs),qa(Q(p.Rs),p.Rm))),
  (p,x)=>{ const S=qa(Q(p.Rs),p.Rm); return V_r09meas6(qm(x,qd(Q(p.Rs),S)),[[x,'the meter is taken to change nothing'],[qm(x,qd(p.Rm,S)),'the meter’s resistance is put on top'],[qm(x,qd(S,Q(p.Rs))),'the change is undone instead of made'],[qm(x,qd(qsub_r09meas6(Q(p.Rs),p.Rm),Q(p.Rs))),'the meter’s resistance is taken off the loop’s']]); });
/* two-meter: the current meter's ohms to the pair's dividing line, √(R_A R_V), for voltage meters that make a square */
T('9·meas6.line','9·meas6','ohms','ohms','the two-meter technique',
  (q,c)=>{ if(q.v.q!==1) return null; const cs=[20,30,40,50,60,80,100,120,150,200,300,400,500,600,1000].filter(r=>r>q.v.p&&(r*r)%q.v.p===0&&r*r/q.v.p>=1000&&r*r/q.v.p<=99999); const r=pk(cs); return r?{V:r*r/q.v.p}:null; },
  p=>'that is the resistance of a current meter used with a voltage meter of '+p.V.toLocaleString('en-US')+' ohms to read a part; the pair’s dividing line, where the two ways of joining them tie, is the square root of the product of their resistances: find it in ohms',
  (p,x)=>RT_r09meas6(qm(x,Q(p.V))),
  (p,x)=>V_r09meas6(RT_r09meas6(qm(x,Q(p.V))),[[qd(qa(x,Q(p.V)),Q(2)),'the two resistances are averaged'],[RT_r09meas6(Q(p.V)),'the root of the voltage meter alone is taken'],[RT_r09meas6(qd(Q(p.V),x)),'the root is taken of their ratio, not their product'],[qd(qm(x,Q(p.V)),Q(2)),'the product is halved, not rooted'],[qm(RT_r09meas6(qm(x,Q(p.V))),Q(2)),'the root is doubled']]));
/* two-meter: a part's ohms to the percent error when read across the part and the current meter together, R_A ÷ R */
T('9·meas6.err','9·meas6','ohms','percent','the two-meter technique',
  (q,c)=>{ const c0=pk([['1.5',Q(3,2)],['1',Q(1)],['2',Q(2)],['1/2',Q(1,2)]].filter(([t,A])=>{ const v=qd(qm(A,Q(100)),q.v); return nice(v)&&F_r09meas6(v)<=100&&F_r09meas6(q.v)>=2; })); return c0?{t:c0[0],A:c0[1]}:null; },
  p=>'that is the resistance of a part read from a current and a voltage taken together, the voltage meter across the part and a current meter of '+p.t+' ohm'+(p.t==='1'||p.t==='1/2'?'':'s')+' together; it is then off by the current meter’s resistance over the part: find that error in percent',
  (p,x)=>qd(qm(p.A,Q(100)),x),
  (p,x)=>V_r09meas6(qd(qm(p.A,Q(100)),x),[[qd(qm(x,Q(100)),p.A),'the share is turned upside down'],[qd(p.A,x),'the share is not turned into percent'],[qd(qm(p.A,Q(100)),qa(x,p.A)),'the meter’s resistance is put over the reading, not the part'],[qm(p.A,Q(100)),'the part is left out']]));
/* clamp: amps in one core to milliamps in the clamp's winding of N turns, whose drive cancels the core's */
T('9·meas6.clamp','9·meas6','amps','milliamps','the clamp technique',
  q=>{ const N=pk([500,1000,2000,2500].filter(N=>nice(qm(q.v,Q(1000,N)))&&F_r09meas6(q.v)<=5000)); return N?{N}:null; },
  p=>'that is a changing current in one core of a cable, closed in a clamp’s ring of iron; the clamp’s winding has '+p.N.toLocaleString('en-US')+' turns, and its current times its turns cancels the core’s drive: find the winding’s current in milliamps',
  (p,x)=>qm(x,Q(1000,p.N)),
  (p,x)=>V_r09meas6(qm(x,Q(1000,p.N)),[[qd(x,Q(p.N)),'the answer is left in amps'],[qm(x,Q(p.N,1000)),'the current is multiplied by the turns, not divided'],[qm(x,Q(1000)),'the turns are left out'],[Q(0),'the whole cable is clamped, out and back cancelling']]));
//@src
S('9·meas6.s_cable','9·meas6','amps','a current in a cable',()=>{ const n=pk([50,100,150,200,250,300,400,500,600,800,1000]), w=pk(WHO); return {v:Q(n),story:w+' needs the current in one core of a feed cable at '+AT()+': about '+n.toLocaleString('en-US')+' amps.'}; });
S('9·meas6.s_div','9·meas6','volts','the open voltage of a divider',()=>{ const n=pk([1,2,3,5,6,9,10,12,15,20,21]), w=pk(WHO); return {v:Q(n),story:w+' works out the open voltage at the middle of a sensor’s divider at '+AT()+': '+n+' volts.'}; });
S('9·meas6.s_part','9·meas6','ohms','a current meter',()=>{ const n=pk([1,2,3,4,5,10,15,20,50,100,150,300]), w=pk(WHO); return {v:Q(n),story:w+' picks a current meter for reading resistances at '+AT()+': it is '+n+' ohm'+(n===1?'':'s')+'.'}; });

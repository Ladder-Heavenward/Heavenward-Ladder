/* 9·bio5 What Can a Meter Tell You About a Nerve? (biology). Techniques: speed, loop, threshold, fall, dividing, gate, gain,
   two-wave, paper, zero-volt. Numbers only from the page: delays 3.5 and 8.5 ms with the places 25 cm apart (50 m a second); a loop
   of 1.5 m at 60 m a second, 3 ms fixed at the muscle end, about half a millisecond a junction; floor 1 mA, time at twice the floor
   0.5 ms, pulses of 0.1 and 1 ms; answers 8.0 and 6.0 mV, cut-off 10%; channels at −70 and 0 mV, conductances 1 and 0.5, a resting
   channel of 1 (rise divided by 2.5 over 1.5); relays 10², messengers 10³ an enzyme; dip 200, climb 400 microvolts; paper at 25 mm a
   second, 0.04 s a small square; 10 mV held at zero by 20 microamperes a square centimetre.
   No link: the gate technique runs a circuit on 1s and 0s, fire or not, where a number link would only copy a table row. */
//@nl
const W_r09bio5=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=v0==null?null:typeof v0==='number'?Q(v0):v0; if(!v||!(v.p>0)||v.p>999||v.q>12||qe(v,r)||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* loop: what is left of a late answer's delay after the travel and the fixed end part counts the junctions, half a millisecond each */
nl('9·bio5.junctions',{cite:'the loop technique',mk:()=>({}),
  say:(p,x,nm)=>'a late answer’s delay, less its travel up and back and less the fixed part at the muscle end, leaves '+nm+' milliseconds; each junction crossed takes about half a millisecond: give the junctions crossed',
  f:x=>{ if(!qpos(x)) return null; const j=wh(qm(x,Q(2))); return j&&j>=1&&j<=12?Q(j):null; },
  w:x=>W_r09bio5(qm(x,Q(2)),[['the half millisecond is multiplied in, not divided',qm(x,Q(1,2))],['each millisecond left is counted as one junction',x],['the fixed end part is counted as one more junction',qa(qm(x,Q(2)),Q(1))],['the travel is counted as a junction too',qa(qm(x,Q(2)),Q(2))]]),
  ln:(x,p,r)=>'junctions = '+qs(x)+' ÷ 1/2 = '+r});
/* dividing: a resting channel opened beside an input divides that input's rise by (old conductances + new) over the old */
nl('9·bio5.divide',{cite:'the dividing technique',mk:()=>pick([{a:Q(3,2),g:Q(1)},{a:Q(3,2),g:Q(1,2)},{a:Q(2),g:Q(1)},{a:Q(1),g:Q(1)},{a:Q(2),g:Q(2)}]),
  say:(p,x,nm)=>'an exciting input raises a cell’s voltage by '+nm+' millivolts while the open conductances add to '+qs(p.a)+'; a channel whose battery sits at rest, of conductance '+qs(p.g)+', opens with it: give the rise now, in millivolts',
  f:(x,p)=>qpos(x)?qm(x,qd(p.a,qa(p.a,p.g))):null,
  w:(x,p)=>W_r09bio5(qm(x,qd(p.a,qa(p.a,p.g))),[['the resting channel is taken to change nothing, as it does alone',x],['the factor is turned over, so the rise grows',qm(x,qd(qa(p.a,p.g),p.a))],['the new channel’s share of the conductance is taken',qm(x,qd(p.g,qa(p.a,p.g)))],['the rise is divided by the new conductance alone',qd(x,p.g)]]),
  ln:(x,p,r)=>'rise = '+qs(x)+' × '+qs(p.a)+' ÷ ('+qs(p.a)+' + '+qs(p.g)+') = '+r});
/* gain: through a chain of stages the gains multiply, so in powers of ten the orders add */
nl('9·bio5.gain',{cite:'the gain technique',mk:()=>({b:pick([0,1,2]),c:pick([2,3])}),
  say:(p,x,nm)=>'one input passes three stages of a chain, with gains of 10 to the power '+nm+', '+(p.b===0?'1':'10 to the power '+p.b)+' and 10 to the power '+p.c+': give the power of ten of the effect',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=9?Q(n+p.b+p.c):null; },
  w:(x,p)=>{ const n=wh(x); return W_r09bio5(Q(n+p.b+p.c),[['the orders are multiplied, not added',n*Math.max(p.b,1)*p.c],['the middle stage is left out',n+p.c],['a gain of 1 is counted as one order of ten',p.b===0?n+1+p.c:null],['each stage is taken to add one order more than its power',n+p.b+p.c+3],['only the largest stage is counted',Math.max(n,p.b,p.c)]]); },
  ln:(x,p,r)=>'orders add: '+qs(x)+' + '+p.b+' + '+p.c+' = '+r});
/* two-wave: the climb, read from the bottom of the dip, over the dip, read from the starting line */
nl('9·bio5.waves',{cite:'the two-wave technique',mk:()=>({k:pick([100,200,300,400,500,600])}),
  say:(p,x,nm)=>'a flash answer dips '+nm+' microvolts below the starting line, then climbs '+p.k+' microvolts from the bottom of the dip: give the climb over the dip',
  f:(x,p)=>qpos(x)?qd(Q(p.k),x):null,
  w:(x,p)=>W_r09bio5(qd(Q(p.k),x),[['the dip is put over the climb',qd(x,Q(p.k))],['the climb is read from the starting line, so the dip is taken off it',qlt(x,Q(p.k))?qd(qsub(Q(p.k),x),x):null],['the waves are taken away, not divided',qlt(x,Q(p.k))?qsub(Q(p.k),x):null],['the dip is added to the climb before dividing',qd(qa(Q(p.k),x),x)]]),
  ln:(x,p,r)=>'climb ÷ dip = '+p.k+' ÷ '+qs(x)+' = '+r});
sd('9·bio5.readings','9·bio5','delays left over, powers of ten, rises and dips',()=>pick([pick([Q(1,2),Q(1),Q(3,2),Q(2)]),pick([1,2,3]),pick([10,20,30,40]),pick([100,200,300,400])]));
//@st
const qlt_r09bio5=(a,b)=>a.p*b.q<b.p*a.q;
const V_r09bio5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p/v.q>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* speed: centimetres between two shock places to metres a second, over the difference of the two delays (cm a ms = 10 m a s) */
T('9·bio5.speed','9·bio5','centimetres','metres a second','the speed technique',
  q=>{ const d=pk([2,3,4,5,8,10].filter(d=>{ const v=qm(q.v,Q(10,d)); return nice(v)&&qf(v)>=10&&qf(v)<=120; })); return d?{d}:null; },
  p=>'that is the distance between two places where a nerve is shocked, and the muscle answers '+p.d+' milliseconds later from the far place than from the near one, the fixed part at the muscle end cancelling in the difference: find the nerve’s speed in metres a second',
  (p,x)=>qm(x,Q(10,p.d)),
  (p,x)=>V_r09bio5(qm(x,Q(10,p.d)),[[qd(x,Q(p.d)),'centimetres a millisecond are read as metres a second'],[qm(x,Q(p.d,10)),'the distance is multiplied by the difference of the delays'],[qm(x,Q(1000,p.d)),'the centimetres are not turned into metres'],[qm(x,Q(100,p.d)),'the milliseconds are not turned into seconds']]));
/* loop: metres of path up and back to milliseconds of travel at the nerve's speed */
T('9·bio5.travel','9·bio5','metres','milliseconds','the loop technique',
  q=>{ const v=pk([50,60].filter(v=>{ const t=qm(q.v,Q(1000,v)); return nice(t)&&qf(t)>=1&&qf(t)<=2000; })); return v?{v}:null; },
  p=>'that is the length of a path up feeling fibres to the spinal cord and back down a motor fibre, run at '+p.v+' metres a second: find the travel time in milliseconds',
  (p,x)=>qm(x,Q(1000,p.v)),
  (p,x)=>V_r09bio5(qm(x,Q(1000,p.v)),[[qd(x,Q(p.v)),'the time is left in seconds'],[qm(x,Q(500,p.v)),'the path is taken one way only and halved'],[qm(x,Q(p.v)),'the path is multiplied by the speed']]));
/* loop: milliseconds of travel to milliseconds of late-answer delay, adding 3 ms fixed and half a ms a junction */
T('9·bio5.late','9·bio5','milliseconds','milliseconds','the loop technique',
  (q,c)=>qf(q.v)>=1&&qf(q.v)<=500&&nice(q.v)?{j:pk([0,1,1])}:null,
  p=>'that is the travel time of a late answer up and back, which also spends 3 milliseconds fixed at the muscle end and '+(p.j?'crosses one junction in the cord, about half a millisecond':'crosses no junction, having run back up the motor fibre itself')+': find the late answer’s delay in milliseconds',
  (p,x)=>qa(x,Q(6+p.j,2)),
  (p,x)=>V_r09bio5(qa(x,Q(6+p.j,2)),[[p.j?qa(x,Q(3)):qa(x,Q(7,2)),p.j?'the junction is left out':'a junction is counted, as for the weak-shock loop'],[qa(x,Q(p.j,2)),'the fixed part at the muscle end is left out'],[x,'only the travel is taken'],[qa(x,Q(12+p.j,2)),'the fixed part is counted twice, once each way']]),{par:1});
/* threshold: the floor current to the threshold for a pulse t ms long, I = b(1 + c/t) with c = 0.5 ms */
T('9·bio5.floor','9·bio5','milliamps','milliamps','the threshold technique',
  q=>{ const t=pk([[Q(1,10),'0.1'],[Q(1,4),'0.25'],[Q(1),'1'],[Q(2),'2']].filter(([t])=>nice(qm(q.v,qa(Q(1),qd(Q(1,2),t))))&&qf(q.v)<=20)); return t?{t:t[0],ts:t[1]}:null; },
  p=>'that is the floor current of a nerve, the least that fires it with an endless pulse, and its time at twice the floor is 0.5 ms; the threshold is the floor times one plus that time over the pulse length: find the threshold for a pulse '+p.ts+' ms long, in milliamps',
  (p,x)=>qm(x,qa(Q(1),qd(Q(1,2),p.t))),
  (p,x)=>V_r09bio5(qm(x,qa(Q(1),qd(Q(1,2),p.t))),[[qm(x,qd(Q(1,2),p.t)),'the floor is left out, so only the part over it is found'],[x,'the pulse length is ignored'],[qm(x,qa(Q(1),qd(p.t,Q(1,2)))),'the pulse length is put over the time, the wrong way up'],[qd(x,p.t),'the threshold is taken in proportion to one over the pulse']]));
/* fall: the first answer's height to the percent fall at a later answer k mV lower */
T('9·bio5.fall','9·bio5','millivolts','percent','the fall technique',
  (q,c)=>{ const k=pk([1,2,3,4,5,10,20].filter(k=>qlt_r09bio5(Q(k),q.v)&&nice(qd(Q(100*k),q.v)))); return k&&qf(q.v)<=200?{k}:null; },
  p=>'that is the height of the first muscle answer in a run of shocks three a second, and the fourth answer is '+p.k+' millivolt'+(p.k===1?'':'s')+' lower: find the fall as a percent of the first',
  (p,x)=>qd(Q(100*p.k),x),
  (p,x)=>V_r09bio5(qd(Q(100*p.k),x),[[Q(p.k),'the fall in millivolts is read as the percent'],[qd(Q(100*p.k),qa(x,Q(-p.k))),'the fall is taken as a percent of the later answer'],[qd(qm(Q(100),qa(x,Q(-p.k))),x),'the later answer is given as a percent of the first']]));
/* paper: millimetres of heart trace to seconds, at 25 mm a second */
T('9·bio5.paper','9·bio5','millimetres','seconds','the paper technique',
  q=>{ const v=qd(q.v,Q(25)); return nice(v)&&qf(q.v)<=500?{}:null; },
  ()=>'that is a stretch of heart trace on paper moving 25 millimetres a second, each small square being 1 millimetre: find the time it spans in seconds',
  (p,x)=>qd(x,Q(25)),
  (p,x)=>V_r09bio5(qd(x,Q(25)),[[qd(x,Q(5)),'the large square’s 0.2 seconds is used for each small square'],[qm(x,Q(25)),'the millimetres are multiplied by the paper speed'],[qd(x,Q(250)),'0.04 is read as 0.004']]));
/* zero-volt: millivolts of open voltage to ohms, over the microamperes that hold the sheet at zero */
T('9·bio5.sheet','9·bio5','millivolts','ohms','the zero-volt technique',
  q=>{ const k=pk([10,20,25,40,50].filter(k=>{ const v=qm(q.v,Q(1000,k)); return nice(v)&&qf(v)<=20000; })); return k?{k}:null; },
  p=>'that is the open voltage across one square centimetre of a sheet of cells with the same salt water on both sides, and holding it at zero volts takes '+p.k+' microamperes: find the sheet’s resistance in ohms',
  (p,x)=>qm(x,Q(1000,p.k)),
  (p,x)=>V_r09bio5(qm(x,Q(1000,p.k)),[[qd(x,Q(p.k)),'the milli and the micro are left as they stand'],[qm(x,Q(p.k)),'the voltage is multiplied by the current'],[qm(x,Q(1000000,p.k)),'the millivolts are taken as volts']]));
//@src
S('9·bio5.s_arm','9·bio5','centimetres','two shock places on an arm',()=>{ const n=pk([20,24,25,30,35,40]), w=pk(WHO); return {v:Q(n),story:w+' marks two places to shock a nerve along an arm at '+AT()+': they are '+n+' centimetres apart.'}; });
S('9·bio5.s_trace','9·bio5','millimetres','a wave on a heart trace',()=>{ const n=pk([2,4,5,9,10,16,20]), w=pk(WHO); return {v:Q(n),story:w+' counts the small squares across one wave of a heart trace at '+AT()+': '+n+' millimetres of paper.'}; });
S('9·bio5.s_answer','9·bio5','millivolts','a first muscle answer',()=>{ const n=pk([5,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' reads the first muscle answer in a run of shocks at '+AT()+': '+n+' millivolts high.'}; });

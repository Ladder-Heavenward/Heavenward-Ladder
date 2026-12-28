/* 14·meas6 How Does an Oscilloscope Draw a Signal? (measuring instruments, rung 14). Techniques: trigger, probe, chain, record,
   stitched-sampling, logic-analyser. Numbers only from the page: bursts of three pulses a tenth of a millisecond apart, a burst a
   millisecond, 5 μs a division over ten divisions; a 1 MΩ input with 15 pF, 70 pF of cable, a 9 MΩ tip with 11 pF, trim 99 − 85 = 14 pF,
   load about 9.9 pF; climb time about 0.35 over the bandwidth, climb times adding as squares; ten thousand samples a sweep, at most a
   thousand million a second; 2 ps steps, 500 repeats for 1 ns; an analyser at 500 million a second on a 100 MHz board clock, 5 samples
   a cycle. Other pulse counts, stores, records and steps are cases; chains are dealt only where the squares add to an exact square.
   All techniques linked. */
//@nl
/* stitched-sampling: repeats needed to fill a screen 1 ns wide, 1000 ps, at a step of x ps */
nl('14·meas6.stitch',{cite:'the stitched-sampling technique',mk:()=>({}),
  say:(p,x,nm)=>'a sampling scope takes one sample after each trigger, each '+nm+' picoseconds later than the last; give how many repeats fill a screen 1 ns, 1000 picoseconds, wide',
  f:x=>qpos(x)&&x.q<=4?qd(Q(1000),x):null,
  w:x=>[['the step is multiplied by the span',qm(x,Q(1000))],['the nanosecond is taken as 100 picoseconds',qd(Q(100),x)],['one more is counted for the sample at the start',qa(qd(Q(1000),x),Q(1))]],
  ln:(x,p,r)=>'1000 ps ÷ '+qs(x)+' ps = '+r});
/* logic-analyser: samples in each cycle of the board's clock, on the analyser's own clock of 500 million a second */
nl('14·meas6.rows',{cite:'the logic-analyser technique',mk:()=>({}),
  say:(p,x,nm)=>'a logic analyser samples on its own clock, 500 million times a second, a board whose clock runs at '+nm+' million cycles a second; give how many samples it takes in each cycle',
  f:x=>qpos(x)&&x.q<=4?qd(Q(500),x):null,
  w:x=>[['the circuit-clock mode is taken, one row a cycle',Q(1)],['the rates are divided the wrong way up',qd(x,Q(500))],['the rates are multiplied',qm(x,Q(500))]],
  ln:(x,p,r)=>'500 ÷ '+qs(x)+' = '+r});
sd('14·meas6.steps','14·meas6','steps in picoseconds and clocks in millions a second',()=>pick([2,4,5,10,20,25,50,100,125,250]));
//@st
const SI_r14meas6=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(!Number.isFinite(n)||n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r14meas6=(v,u)=>u?SI_r14meas6(v,...u):(!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000);
const V3_r14meas6=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r14meas6(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DZ_r14meas6=v=>{ const f=v.p/v.q, s=String(+f.toFixed(4)); return Math.abs(+s-f)<1e-12?s:qs(v); };
const sub_r14meas6=(a,b)=>qa(a,qn(b)), lt_r14meas6=(a,b)=>a.p*b.q<b.p*a.q, F_r14meas6=a=>a.p/a.q;
const US_r14meas6=[-6,-9,0], NS_r14meas6=[-9,-9,0], S_r14meas6=[0,-9,0], HZ_r14meas6=[0,0,9], V_r14meas6=[0,-9,9];
/* trigger: the sweep a division, in microseconds, to the shortest hold-off: (k − 1) gaps less the ten-division sweep */
T('14·meas6.hold','14·meas6','microseconds','microseconds','the trigger technique',
  (q,c)=>{ const s=pk([[3,100],[4,50],[2,200],[5,20],[3,250],[2,500],[4,300]].filter(([k,g])=>lt_r14meas6(qm(q.v,Q(10)),Q((k-1)*g))&&OK_r14meas6(sub_r14meas6(Q((k-1)*g),qm(q.v,Q(10))),US_r14meas6))); return s?{k:s[0],g:s[1]}:null; },
  p=>'that is the sweep a division of a scope watching bursts of '+p.k+' pulses, '+p.g+' microseconds apart, a burst each millisecond; the screen is ten divisions, and after each sweep the hold-off must outlast the rest of the burst, so the next sweep waits for the next burst: find the shortest hold-off, in microseconds',
  (p,x)=>sub_r14meas6(Q((p.k-1)*p.g),qm(x,Q(10))),
  (p,x)=>V3_r14meas6(sub_r14meas6(Q((p.k-1)*p.g),qm(x,Q(10))),[[Q((p.k-1)*p.g),'the sweep’s own time is forgotten'],[sub_r14meas6(Q(p.k*p.g),qm(x,Q(10))),'the pulses are counted, not the gaps between them'],[sub_r14meas6(Q((p.k-1)*p.g),x),'one division is taken as the whole sweep'],[sub_r14meas6(Q(1000),qm(x,Q(10))),'the longest hold-off, before the next burst, is given']],US_r14meas6));
/* probe: what a scope reads through a divide-by-ten probe it was not told of, to the true volts */
T('14·meas6.tenth','14·meas6','volts','volts','the probe technique',
  (q,c)=>OK_r14meas6(qm(q.v,Q(10)),V_r14meas6)&&F_r14meas6(q.v)<=50?{}:null,
  ()=>'that is what a scope shows through a divide-by-ten probe, a 9 MΩ resistor in its tip before the scope’s 1 MΩ input, when the scope has not been told the probe divides: find the true voltage at the tip, in volts',
  (p,x)=>qm(x,Q(10)),
  (p,x)=>V3_r14meas6(qm(x,Q(10)),[[qd(x,Q(10)),'the reading is divided again'],[qm(x,Q(9)),'the tip’s nine is taken as the ratio'],[x,'the reading is taken as true']],V_r14meas6));
/* probe: the tip's store to the trimmer at the scope end, 9 × tip less the input's and cable's stores */
T('14·meas6.trim','14·meas6','picofarads of store','picofarads of store','the probe technique',
  (q,c)=>{ const s=pk([[15,70],[20,60],[13,50],[15,40],[25,55]].filter(([a,b])=>F_r14meas6(q.v)<=200&&lt_r14meas6(Q(a+b),qm(q.v,Q(9)))&&OK_r14meas6(sub_r14meas6(qm(q.v,Q(9)),Q(a+b))))); return s?{a:s[0],b:s[1]}:null; },
  p=>'that is the store beside the 9 MΩ resistor in a divide-by-ten probe’s tip; the scope’s input has '+p.a+' picofarads and the cable '+p.b+', and for every part of a signal to arrive divided alike the tip’s store must be one ninth of all the store at the scope end: find the trimmer’s store, in picofarads',
  (p,x)=>sub_r14meas6(qm(x,Q(9)),Q(p.a+p.b)),
  (p,x)=>V3_r14meas6(sub_r14meas6(qm(x,Q(9)),Q(p.a+p.b)),[[qm(x,Q(9)),'the input and cable are forgotten'],[sub_r14meas6(qm(x,Q(10)),Q(p.a+p.b)),'ten times the tip is used, from the probe’s ten'],[qa(qm(x,Q(9)),Q(p.a+p.b)),'the input and cable are added'],[sub_r14meas6(qd(x,Q(9)),Q(p.a+p.b)),'the tip is divided by nine']]));
/* probe: the tip's store to the load the circuit sees, the tip in a row with nine times it: 9/10 of the tip */
T('14·meas6.load','14·meas6','picofarads of store','picofarads of store','the probe technique',
  (q,c)=>F_r14meas6(q.v)<=1000&&OK_r14meas6(qm(q.v,Q(9,10)))?{}:null,
  ()=>'that is the store beside the resistor in a trimmed divide-by-ten probe’s tip, in a row with nine times as much at the scope end; stores in a row take the one over the sum of the ones over each: find the store the circuit sees, in picofarads',
  (p,x)=>qm(x,Q(9,10)),
  (p,x)=>V3_r14meas6(qm(x,Q(9,10)),[[qm(x,Q(10)),'the stores in a row are added'],[qm(x,Q(9)),'the scope end’s store is taken as the load'],[x,'the tip alone is taken as the load'],[qd(x,Q(10)),'a tenth of the tip is taken, from the probe’s ten']]));
/* chain: the bandwidth in hertz to the climb time in seconds, 0.35 over the bandwidth */
T('14·meas6.climb','14·meas6','hertz','seconds','the chain technique',
  (q,c)=>OK_r14meas6(qd(Q(7,20),q.v),S_r14meas6)?{}:null,
  ()=>'that is the bandwidth of a scope’s amplifier or probe, the rate of a smooth wave it shows at about seven tenths of its size, and its climb time is about 0.35 over its bandwidth: find the climb time, in seconds',
  (p,x)=>qd(Q(7,20),x),
  (p,x)=>V3_r14meas6(qd(Q(7,20),x),[[qd(Q(1),x),'the 0.35 is left out'],[qd(Q(7,10),x),'0.7 is used, from the seven tenths of the size'],[qd(Q(7,200),x),'the 0.35 is read as 0.035'],[qd(x,Q(7,20)),'the bandwidth is divided by 0.35']],S_r14meas6));
/* chain: one climb time in nanoseconds and another to the chain's, adding as squares; dealt only where the sum is an exact square */
T('14·meas6.chain','14·meas6','nanoseconds','nanoseconds','the chain technique',
  (q,c)=>{ const t=pk([[3,4,5],[4,3,5],[6,8,10],[8,6,10],[5,12,13],[12,5,13],[8,15,17],[15,8,17]].filter(([a,b,h])=>{ const k=qd(q.v,Q(a)); return k.q<=2&&F_r14meas6(k)<=50&&OK_r14meas6(qm(k,Q(b)),NS_r14meas6)&&OK_r14meas6(qm(k,Q(h)),NS_r14meas6); })); if(!t) return null; const k=qd(q.v,Q(t[0])); return {y:qm(k,Q(t[1])),h:qm(k,Q(t[2]))}; },
  p=>'that is the climb time of a signal’s edge, read through a probe and amplifier that climb together in '+DZ_r14meas6(p.y)+' ns; for smooth edges climb times add as squares along the chain: find the climb time the screen shows, in nanoseconds',
  (p,x)=>p.h,
  (p,x)=>V3_r14meas6(p.h,[[qa(x,p.y),'the climb times are added, not their squares'],[lt_r14meas6(x,p.y)?p.y:x,'the slower of the two is taken'],[qa(qm(x,x),qm(p.y,p.y)),'the squares are added and the root forgotten']],NS_r14meas6));
/* record: the sweep a division, in microseconds, to the sample rate: N samples over ten divisions, capped at a thousand million */
T('14·meas6.record','14·meas6','microseconds','hertz','the record technique',
  (q,c)=>{ const N=pk([1000,2000,5000,10000].filter(N=>OK_r14meas6(RR_r14meas6(N,q.v),HZ_r14meas6))); return N?{N}:null; },
  p=>'that is the sweep a division of a digital scope that keeps '+p.N.toLocaleString('en-US')+' samples a sweep over ten divisions, and samples at most a thousand million times a second: find the rate it samples at, in hertz',
  (p,x)=>RR_r14meas6(p.N,x),
  (p,x)=>V3_r14meas6(RR_r14meas6(p.N,x),[[Q(1000000000),'the top rate is taken to hold at every sweep'],[qd(Q(p.N*1000000),x),'the ten divisions are forgotten'],[qd(Q(p.N*100000),qm(x,Q(1000))),'the microseconds are taken as milliseconds'],[qd(qm(x,Q(10)),Q(p.N)),'the time is put over the samples']],HZ_r14meas6));
const RR_r14meas6=(N,x)=>{ const r=qd(Q(N*100000),x); return r.p>1000000000*r.q?Q(1000000000):r; };
//@src
S('14·meas6.s_div','14·meas6','microseconds','a scope’s sweep',()=>{ const n=pk([1,2,5,10,20,50]), w=pk(WHO); return {v:Q(n),story:w+' sets a scope’s sweep at '+AT()+' to '+n+' microseconds a division.'}; });
S('14·meas6.s_tip','14·meas6','picofarads of store','a probe’s tip',()=>{ const n=pk([10,11,12,20,30]), w=pk(WHO); return {v:Q(n),story:w+' reads the data sheet of a divide-by-ten probe at '+AT()+': its tip has '+n+' picofarads of store beside its resistor.'}; });
S('14·meas6.s_edge','14·meas6','nanoseconds','an edge on a data line',()=>{ const n=pk([3,4,6,8,12,15,5]), w=pk(WHO); return {v:Q(n),story:w+' looks up how fast a data line’s edges climb at '+AT()+': '+n+' nanoseconds.'}; });

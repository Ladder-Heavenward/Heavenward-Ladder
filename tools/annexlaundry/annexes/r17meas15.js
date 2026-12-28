/* 17·meas15 How Do Weather Balloons and Radars Sound the Sky? (measuring instruments, rung 17). Techniques: radiosonde, lag, layer,
   echo-timing, decibel, pulse-speed, profiler, layer-channel, two-target. Numbers only from the page: a sonde climbing about 5 m/s,
   lag = climb rate × τ (60 s, 300 m); r = ct/2 (1 ms, 150 km), r_max = c ÷ (2 × pulses a second) (1000 a second, 150 km);
   power falls as one over the distance squared (half the distance, 4 times); decibels are ten times the log to base 10 of Z;
   v_max = λ × pulses a second ÷ 4 with λ = 10 cm (25 m/s at 1000); space 2.7 K at 1000 counts, the plate (300 K on the page) at 13 000 counts,
   a straight line between (9000 counts, about 201 K). Other climb rates, times, pulse rates and counts are made-up cases.
   No link: the radiosonde technique's corrections are read from a maker's table; the layer technique's thickness needs ln of a pressure
   ratio and the layer-channel peak at p = 1/k needs e, neither exact; the beam's rise r² ÷ 17 000 is not exact for round distances;
   the profiler's tilt share 0.26 is the sine of 15 degrees (rung 21), and its sound temperature (c ÷ 20.05)² is not exact. */
//@nl
const W_r17meas15=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const L10_r17meas15=v=>{ if(!v||!(v.p>0)) return null; let n=v.p, d=v.q, k=0; while(n%10===0){ n/=10; k++; } while(d%10===0){ d/=10; k--; } return n===1&&d===1?k:null; };
/* decibel: an echo strength Z given in decibels, ten times its log to base 10 */
nl('17·meas15.db',{cite:'the decibel technique',mk:()=>({}),
  say:(p,x,nm)=>'a weather radar’s echo strength Z from a box of rain is '+nm+'; give it as the echo’s decibel strength, ten times its log to base 10',
  f:x=>{ const k=L10_r17meas15(x); return k!==null&&k>=1&&k<=8?Q(10*k):null; },
  w:x=>{ const k=L10_r17meas15(x); return W_r17meas15(Q(10*k),[['twenty times the log is taken, as for swings',20*k],['the log is given without the ten',k],['Z is divided by ten, not logged',qd(x,Q(10))],['ten is added to the log, not multiplied',k+10]]); },
  ln:(x,p,r)=>'10 log₁₀ '+qs(x)+' = '+r});
/* decibel: rain that fills the beam sends back power as one over the distance squared */
nl('17·meas15.far',{cite:'the decibel technique',mk:()=>({}),
  say:(p,x,nm)=>'the same rain, filling the beam, is moved to '+nm+' times its distance from a radar, and the power it sends back falls as one over the distance squared; give the power received as a share of what it was',
  f:x=>qpos(x)&&!qe(x,Q(1))?qd(Q(1),qm(x,x)):null,
  w:x=>W_r17meas15(qd(Q(1),qm(x,x)),[['the power is taken to fall as one over the distance',qd(Q(1),x)],['the power is taken to grow as the distance squared',qm(x,x)],['the beam’s widening is counted twice, one over the fourth power',qd(Q(1),qm(qm(x,x),qm(x,x)))],['the power is taken to fall as one over twice the distance',qd(Q(1),qm(x,Q(2)))]]),
  ln:(x,p,r)=>'1 ÷ '+qs(x)+'² = '+r});
sd('17·meas15.echoes','17·meas15','echo strengths and distances',()=>pick([pick([10,100,1000,10000,100000,1000000]),pick([2,3,Q(1,2),Q(1,3),Q(3,2)])]));
//@st
const SI_r17meas15=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17meas15=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r17meas15(v);
const V_r17meas15=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17meas15(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const T0_r17meas15=T;
{ /* stations dealt only when three slips survive */
const T=(id,step,i,o,cite,mk,say,f,w,ex)=>T0_r17meas15(id,step,i,o,cite,mk.length>1?(q,c)=>{ const p=mk(q,c); return p&&w(p,q.v).length>=3?p:null; }:q=>{ const p=mk(q); return p&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
/* lag: a sensor's time τ to the height its readings lag, climb rate × τ */
T('17·meas15.lag','17·meas15','seconds','metres','the lag technique',
  q=>{ if(!(qf(q.v)>0&&qf(q.v)<=300)) return null; const c=pk([4,5,6].filter(c=>OK_r17meas15(qm(q.v,Q(c))))); return c?{c}:null; },
  p=>'that is the lag time of a radiosonde’s humidity film high in the cold air, and the sonde climbs at '+p.c+' m/s, so each reading belongs lower by the climb rate times the lag time: find how far lower, in metres',
  (p,x)=>qm(x,Q(p.c)),
  (p,x)=>V_r17meas15(qm(x,Q(p.c)),[[qd(x,Q(p.c)),'the lag time is divided by the climb rate'],[qm(x,Q(60*p.c)),'the lag time is read in minutes'],[qm(x,Q(2*p.c)),'the lag is counted out and back, as for an echo'],[qa(x,Q(p.c)),'the climb rate is added to the lag time']]));
/* echo-timing: a trip time to the echo's distance, c t ÷ 2: 0.15 km for each microsecond */
T('17·meas15.echo','17·meas15','microseconds','kilometres','the echo-timing technique',
  q=>qf(q.v)>=1&&qf(q.v)<=4000&&OK_r17meas15(qm(q.v,Q(3,20)))?{}:null,
  ()=>'that is the time from a radar’s pulse leaving to its echo coming back; radio waves run at three hundred thousand kilometres a second, and the pulse goes out and back, so the distance is half the trip: find the echo’s distance in kilometres',
  (p,x)=>qm(x,Q(3,20)),
  (p,x)=>V_r17meas15(qm(x,Q(3,20)),[[qm(x,Q(3,10)),'the whole trip is taken as the distance'],[qm(x,Q(3,40)),'the trip is halved twice'],[qm(x,Q(150)),'the microseconds are read as milliseconds'],[qd(x,Q(3,20)),'the time is divided by the speed']]));
/* echo-timing: pulses a second to the farthest distance heard before the next pulse, c ÷ (2 × rate) */
T('17·meas15.range','17·meas15','hertz','kilometres','the echo-timing technique',
  (q,c)=>qf(q.v)>=50&&qf(q.v)<=5000&&OK_r17meas15(qd(Q(150000),q.v))?{}:null,
  ()=>'that is how many pulses a second a radar sends; each echo must return before the next pulse leaves, and radio waves run at three hundred thousand kilometres a second out and back: find the farthest distance it hears, in kilometres',
  (p,x)=>qd(Q(150000),x),
  (p,x)=>V_r17meas15(qd(Q(150000),x),[[qd(Q(300000),x),'the trip out and back is not halved'],[qd(x,Q(150000)),'the pulse rate is put over the speed'],[qd(Q(150),x),'the speed is taken in kilometres a millisecond against pulses a second'],[qd(Q(75000),x),'the trip is halved twice']]));
/* pulse-speed: pulses a second to the folding limit, λ × rate ÷ 4 with λ = 0.1 m */
T('17·meas15.fold','17·meas15','hertz','metres a second','the pulse-speed technique',
  (q,c)=>qf(q.v)>=100&&qf(q.v)<=5000&&OK_r17meas15(qd(q.v,Q(40)))?{}:null,
  ()=>'that is how many pulses a second a weather radar of 10 cm waves sends; the fastest speed along the beam it reads without folding is a quarter of the wavelength times the pulses a second: find that folding limit in metres a second',
  (p,x)=>qd(x,Q(40)),
  (p,x)=>V_r17meas15(qd(x,Q(40)),[[qd(x,Q(20)),'half the wavelength is taken, not a quarter'],[qd(x,Q(10)),'the wavelength times the rate is taken whole'],[qd(x,Q(4)),'the wavelength is read as 1 m'],[qd(Q(40),x),'the rate is put under the wavelength']]));
/* two-target: a scene's counts to its glow temperature on the straight line through space (1000 counts, 2.7 K) and the warm plate
   (13 000 counts; the plate's thermometers read 302.7 K here, a made-up case near the page's 300 K that keeps the span at 300) */
const TT_r17meas15=x=>qa(Q(27,10),qm(qd(qa(x,Q(-1000)),Q(12000)),Q(300)));
T('17·meas15.sounder','17·meas15','counts','kelvin','the two-target technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<=1000||q.v.p>13000) return null; const r=TT_r17meas15(q.v); return qf(r)>=150&&qf(r)<=320&&OK_r17meas15(r)?{}:null; },
  ()=>'that is what a sounder channel reads looking down at the Earth; on the same sweep it read 1000 counts on cold space at 2.7 K and 13 000 counts on a warm black plate whose thermometers read 302.7 K, and between the two the glow temperature is a straight line in the counts: find the scene’s glow temperature in kelvin',
  (p,x)=>TT_r17meas15(x),
  (p,x)=>{ const r=TT_r17meas15(x); return V_r17meas15(r,[[qa(r,Q(-27,10)),'space’s 2.7 K is left off'],[qa(Q(27,10),qd(x,Q(40))),'the counts on space are not taken off first'],[qa(r,Q(-27,5)),'space’s 2.7 K is taken off, not added'],[qm(qd(x,Q(13000)),Q(3027,10)),'the line is taken through zero counts at zero kelvin']]); });
}
//@src
S('17·meas15.s_prf','17·meas15','hertz','a radar’s pulse rate',()=>{ const n=pk([500,600,750,1000,1200,1500,2000]), w=pk(WHO); return {v:Q(n),story:w+' sets a weather radar at '+AT()+' to send '+n.toLocaleString('en-US')+' pulses a second.'}; });
S('17·meas15.s_scene','17·meas15','counts','a sounder channel',()=>{ const n=892+40*pk([203,220,240,250,263,280]), w=pk(WHO); return {v:Q(n),story:w+' reads one channel of a satellite’s microwave sounder at '+AT()+': '+n.toLocaleString('en-US')+' counts over the sea.'}; });

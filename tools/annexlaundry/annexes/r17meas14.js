/* 17·meas14 How Big Was the Earthquake? (measuring instruments, rung 17). Techniques: station, reply, wave-gap, locating, near-magnitude,
   magnitude-family, strain-meter, tilt-meter. Numbers only from the page: sensor 1500 V for each metre a second, digitiser 400 000
   counts a volt, so 600 counts for each micrometre a second (6000 counts, 10 micrometres a second); a timing error moves a distance by
   the wave's speed times the error; first wave 6 km/s, second 3.5 km/s, so d = 8.4 × gap (4.4 s, 37 km); near magnitude log₁₀ A + 3
   at 100 km, a tenfold swing one step up; cement settling 800 to 200 billionths in 60 days (a factor of 4, so halving every 30 days);
   tilt as rise over run, 0.0004 mm in 1 m is 0.4 mm in 1 km. Other gaps, clock errors, swings, bases and rises are made-up cases.
   No link: the reply technique divides by a chart rate by rate, which waits for rung 32; the locating technique fits a sum of squares
   by trial; the long-wave rule's 1.66 log Δ + 3.3 and the near rule's distance terms away from 100 km are not exact; the
   magnitude-family ceilings are readings off a table, not a step. */
//@nl
const W_r17meas14=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const L10_r17meas14=v=>{ if(!v||!(v.p>0)) return null; let n=v.p, d=v.q, k=0; while(n%10===0){ n/=10; k++; } while(d%10===0){ d/=10; k--; } return n===1&&d===1?k:null; };
/* station: counts over the station's scale, 600 counts for each micrometre a second (0.6 for each nanometre a second) */
const U_r17meas14=x=>{ const v=qd(x,Q(600)); return v.q<=12&&v.p<=999?1:0; };
nl('17·meas14.speed',{cite:'the station technique',mk:()=>({}),
  say:(p,x,nm)=>'a station’s sensor gives 1500 V for each metre a second and its digitiser four hundred thousand counts a volt, so 600 counts for each micrometre a second; a sample reads '+nm+' counts: give the ground’s speed in '+(x&&qpos(x)&&U_r17meas14(x)?'micrometres':'nanometres')+' a second',
  f:x=>qpos(x)?(U_r17meas14(x)?qd(x,Q(600)):qd(x,Q(3,5))):null,
  w:x=>{ const k=U_r17meas14(x)?Q(1):Q(1000); return W_r17meas14(qm(qd(x,Q(600)),k),[['only the sensor’s 1500 is divided out',qm(qd(x,Q(1500)),k)],['the counts are multiplied by the scale',qm(qm(x,Q(600)),k)],['the two scales are added, not multiplied',qm(qd(x,Q(1900)),k)],['the digitiser’s counts a volt are read as 400',qm(qd(x,Q(400)),k)],['micrometres and nanometres are mixed up',U_r17meas14(x)?qm(qd(x,Q(600)),Q(1000)):qd(x,Q(600))]]); },
  ln:(x,p,r)=>U_r17meas14(x)?qs(x)+' ÷ 600 = '+r:qs(x)+' ÷ 600 × 1000 = '+r});
/* near-magnitude: at 100 km the distance correction is 3, so M = log₁₀ A + 3 */
nl('17·meas14.near',{cite:'the near-magnitude technique',mk:()=>({}),
  say:(p,x,nm)=>'the twisting-wire seismograph’s largest sideways swing is '+nm+' mm for a quake 100 km away, where the correction for distance is 3 (pinned so that 1 mm at 100 km is magnitude 3): give the near magnitude',
  f:x=>{ const k=L10_r17meas14(x); return k!==null&&k>=-2&&k<=4?Q(k+3):null; },
  w:x=>{ const k=L10_r17meas14(x); return W_r17meas14(Q(k+3),[['the correction for distance is left off',k],['the swing is added without its log',qa(x,Q(3))],['the swing is read in centimetres before its log is taken',k+2],['the log is taken as the swing over ten',qa(qd(x,Q(10)),Q(3))],['the correction is multiplied, not added',3*k]]); },
  ln:(x,p,r)=>'log₁₀ '+qs(x)+' + 3 = '+r});
/* strain-meter: settling falls by 4 in 60 days, so it halves every 30 */
nl('17·meas14.settle',{cite:'the strain-meter technique',mk:()=>({d:pick([30,60,90])}),
  say:(p,x,nm)=>'a borehole strain meter’s settling reads '+nm+' billionths and dies away as an exponential that falls by a factor of 4 in 60 days, so it halves every 30; give what is left of it '+p.d+' days later, in billionths',
  f:(x,p)=>qpos(x)?qd(x,Q(Math.pow(2,p.d/30))):null,
  w:(x,p)=>{ const k=p.d/30; return W_r17meas14(qd(x,Q(Math.pow(2,k))),[['the factor of 4 is used for every 30 days',qd(x,Q(Math.pow(4,k)))],['the settling is taken to fall in a straight line, a quarter of it every 30 days',k<4?qm(x,Q(4-k,4)):null],['the halvings are added up, not multiplied',qd(x,Q(2*k))],['the factor of 4 is used once, whatever the days',qd(x,Q(4))]]); },
  ln:(x,p,r)=>qs(x)+' × (1/2)^('+p.d+' ÷ 30) = '+r});
/* tilt-meter: a rise in micrometres over a base in metres is the tilt in millimetres a kilometre */
nl('17·meas14.tilt',{cite:'the tilt-meter technique',mk:()=>({b:pick([10,20,25,50])}),
  say:(p,x,nm)=>'a water-tube tilt meter’s two pots stand '+p.b+' m apart, and the water in one stands '+nm+' micrometres higher than in the other; give the tilt as rise over run, in millimetres a kilometre',
  f:(x,p)=>qpos(x)?qd(x,Q(p.b)):null,
  w:(x,p)=>W_r17meas14(qd(x,Q(p.b)),[['the base is left out',x],['the rise is multiplied by the base',qm(x,Q(p.b))],['the base is read in kilometres as if it were metres, a thousand times too small a tilt',qd(x,Q(1000*p.b))],['the run is put over the rise',qd(Q(p.b),x)]]),
  ln:(x,p,r)=>qs(x)+' µm ÷ '+p.b+' m = '+r+' mm a km'});
sd('17·meas14.readings','17·meas14','counts, swings, settling and rises',()=>pick([pick([600,1200,3000,6000,1800]),pick([1,10,100,Q(1,10),1000]),pick([800,400,200,240,480]),pick([10,20,40,50,100])]));
//@st
const SI_r17meas14=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17meas14=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r17meas14(v);
const V_r17meas14=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17meas14(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const T0_r17meas14=T;
{ /* stations dealt only when three slips survive */
const T=(id,step,i,o,cite,mk,say,f,w,ex)=>T0_r17meas14(id,step,i,o,cite,mk.length>1?(q,c)=>{ const p=mk(q,c); return p&&w(p,q.v).length>=3?p:null; }:q=>{ const p=mk(q); return p&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
/* wave-gap: the gap between the first and second waves to the distance, d = gap × 6 × 3.5 ÷ (6 − 3.5) = 8.4 × gap */
T('17·meas14.gap','17·meas14','seconds','kilometres','the wave-gap technique',
  q=>qf(q.v)>0&&qf(q.v)<=120&&OK_r17meas14(qm(q.v,Q(42,5)))?{}:null,
  ()=>'that is the gap between the first wave and the second at a station; in the upper crust the first wave runs at 6 km/s and the second at 3.5 km/s, so the distance is the gap times their product over their difference, 8.4 km for each second: find the distance in kilometres',
  (p,x)=>qm(x,Q(42,5)),
  (p,x)=>V_r17meas14(qm(x,Q(42,5)),[[qm(x,Q(6)),'the gap is multiplied by the first wave’s speed'],[qm(x,Q(7,2)),'the gap is multiplied by the second wave’s speed'],[qm(x,Q(5,2)),'the gap is multiplied by the difference of the speeds'],[qd(x,Q(42,5)),'the gap is divided by the factor']]));
/* station: a clock error moves a distance by the wave's speed times the error */
T('17·meas14.clock','17·meas14','seconds','metres','the station technique',
  q=>{ if(!(qf(q.v)>0&&qf(q.v)<=2)) return null; const s=pk([[6000,'first','6'],[3500,'second','3.5']].filter(([v])=>OK_r17meas14(qm(q.v,Q(v))))); return s?{v:s[0],n:s[1],s:s[2]}:null; },
  p=>'that is how far a station’s clock is wrong; the '+p.n+' wave crosses the rock at '+p.s+' km/s, and a timing error moves the distance by the wave’s speed times the error: find how far the quake is put wrong, in metres',
  (p,x)=>qm(x,Q(p.v)),
  (p,x)=>V_r17meas14(qm(x,Q(p.v)),[[qm(x,Q(p.v,1000)),'the speed in kilometres a second is read as metres a second'],[qm(x,Q(2*p.v)),'the error is counted out and back, as for an echo'],[qd(Q(p.v),x),'the speed is divided by the error'],[qm(x,Q(42,5)),'the wave-gap factor is used for a clock error']]));
}
//@src
S('17·meas14.s_gap','17·meas14','seconds','a gap on a record',()=>{ const n=pk([2,3,4,5,6,10,15,20,25]), w=pk(WHO); return {v:Q(n),story:w+' reads a small quake’s record at '+AT()+': the second wave comes '+n+' seconds after the first.'}; });

/* 17·meas16 How Bright Is a Star? (measuring instruments, rung 17). Techniques: ring, detector, filter, air-line, standard-star,
   neighbour, light-curve. Numbers only from the page: a ring of 50 pixels, the sky 200 counts a pixel (10 000 counts), a 30 s picture;
   a magnitude is minus 2.5 times the log to base 10 of a ratio of light, so a ratio of 100 is 5 magnitudes; a counting tube blind for
   20 billionths of a second, true rate n ÷ (1 − nδ); a pixel cleaned as (raw − zero − warmth) ÷ even-light share, zero 300 and warmth
   20 (smaller zeros and warmths are made-up cases); dimming 0.15 a magnitude for each air mass; a phase is the part after the whole number of (t − t₀) ÷ P. Other ring sums,
   exposures, rates, shares, air masses and periods are made-up cases. Magnitudes, counts and phases are plain numbers, and count
   magnitudes on an instrument's own scale are negative, so every technique here is a number link.
   No link: the filter technique multiplies shares wavelength by wavelength, a table, not a step; the standard-star technique works on
   negative count magnitudes; the light-curve's period correction (0.02 days over 100 periods) gives a value too fine for a link. */
//@nl
const W_r17meas16=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const L10_r17meas16=v=>{ if(!v||!(v.p>0)) return null; let n=v.p, d=v.q, k=0; while(n%10===0){ n/=10; k++; } while(d%10===0){ d/=10; k--; } return n===1&&d===1?k:null; };
/* ring: the ring's sum less 50 pixels of sky at 200 counts, over the exposure */
nl('17·meas16.ring',{cite:'the ring technique',mk:()=>({t:pick([2,5,10])}),
  say:(p,x,nm)=>'a ring of 50 pixels round a star sums '+nm+' thousand counts in a '+p.t+' second picture, and the sky round it gives 200 counts a pixel; give the star’s own counts a second, in thousands',
  f:(x,p)=>qpos(x)&&qlt(Q(10),x)?qd(qsub(x,Q(10)),Q(p.t)):null,
  w:(x,p)=>W_r17meas16(qd(qsub(x,Q(10)),Q(p.t)),[['the sky is not taken off',qd(x,Q(p.t))],['the sky of one pixel only is taken off',qd(qsub(x,Q(1,5)),Q(p.t))],['the counts are multiplied by the exposure, not divided',qm(qsub(x,Q(10)),Q(p.t))],['the exposure is left out',qsub(x,Q(10))]]),
  ln:(x,p,r)=>'('+qs(x)+' − 50 × 0.2) ÷ '+p.t+' = '+r});
/* neighbour: a light ratio to a magnitude difference, 2.5 log₁₀ of the ratio */
nl('17·meas16.mag',{cite:'the neighbour technique',mk:()=>({}),
  say:(p,x,nm)=>'in one picture a changing star gives '+nm+' times the light of its comparison star, the air’s share cancelling in the ratio; give how many magnitudes brighter it is, 2.5 times the log to base 10 of the ratio',
  f:x=>{ const k=L10_r17meas16(x); return k!==null&&k>=1&&k<=6?qm(Q(5,2),Q(k)):null; },
  w:x=>{ const k=L10_r17meas16(x); return W_r17meas16(qm(Q(5,2),Q(k)),[['the 2.5 is left out',k],['ten times the log is taken, as for decibels',10*k],['the ratio is divided by 2.5, with no log',qd(x,Q(5,2))],['the ratio is taken as a magnitude difference straight',x]]); },
  ln:(x,p,r)=>'2.5 × log₁₀ '+qs(x)+' = '+r});
/* detector: a counting tube blind 20 billionths of a second after each pulse; n million a second shown, n ÷ (1 − n ÷ 50) true */
nl('17·meas16.blind',{cite:'the detector technique',mk:()=>({}),
  say:(p,x,nm)=>'a counting tube shows '+nm+' million pulses a second and is blind for 20 billionths of a second after each, so it misses the rate read times the blind time as a share; give the true rate, in millions a second',
  f:x=>qpos(x)&&qlt(x,Q(25))?qd(x,qsub(Q(1),qd(x,Q(50)))):null,
  w:x=>W_r17meas16(qd(x,qsub(Q(1),qd(x,Q(50)))),[['the rate is multiplied by the share kept, not divided',qm(x,qsub(Q(1),qd(x,Q(50))))],['the share missed is added once',qm(x,qa(Q(1),qd(x,Q(50))))],['the rate is divided by the share missed, not the share kept',qd(x,qd(x,Q(50)))],['the rate read is taken as true',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ (1 − '+qs(x)+' × 0.02) = '+r});
/* detector: a pixel cleaned of its zero and warmth and divided by its even-light share (the page's zero 300 and warmth 20, or smaller made-up cases) */
nl('17·meas16.clean',{cite:'the detector technique',mk:()=>({s:pick([[4,5,'0.8'],[5,4,'1.25'],[9,10,'0.9'],[6,5,'1.2'],[1,2,'0.5']]),z:pick([[300,20],[300,20],[100,10],[50,5],[40,10]])}),
  say:(p,x,nm)=>'a camera pixel reads '+nm+' counts; its zero picture gives '+p.z[0]+', its warmth picture '+p.z[1]+', and its even-light share is '+p.s[2]+'; give the clean count',
  f:(x,p)=>{ const n=wh(x), z=p.z[0]+p.z[1]; return n&&n>z?qd(Q(n-z),Q(p.s[0],p.s[1])):null; },
  w:(x,p)=>{ const n=wh(x), z=p.z[0]+p.z[1], s=Q(p.s[0],p.s[1]); return W_r17meas16(qd(Q(n-z),s),[['the count is multiplied by the even-light share',qm(Q(n-z),s)],['only the zero is taken off',qd(Q(n-p.z[0]),s)],['the share divides the raw count before the zero and warmth come off',qsub(qd(x,s),Q(z))],['the even-light share is left out',Q(n-z)]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.z[0]+' − '+p.z[1]+') ÷ '+p.s[2]+' = '+r});
/* air-line: the dimming at air mass X is the slope times X */
nl('17·meas16.air',{cite:'the air-line technique',mk:()=>pick([{k:Q(3,20),s:'0.15'},{k:Q(1,4),s:'0.25'},{k:Q(1,5),s:'0.2'},{k:Q(1,10),s:'0.1'}]),
  say:(p,x,nm)=>'on a clear night the air dims a star by '+p.s+' of a magnitude for each air mass; a star is read at air mass '+nm+': give how many magnitudes fainter it reads than above the air',
  f:(x,p)=>qpos(x)&&!qlt(x,Q(1))&&!qlt(Q(6),x)?qm(x,p.k):null,
  w:(x,p)=>W_r17meas16(qm(x,p.k),[['air mass is counted from overhead as if overhead were none',qm(qsub(x,Q(1)),p.k)],['the air mass is left out',p.k],['the air mass is divided by the dimming',qd(x,p.k)],['the dimming is added to the air mass',qa(x,p.k)]]),
  ln:(x,p,r)=>p.s+' × '+qs(x)+' = '+r});
/* light-curve: the phase, the part after the whole number of periods */
nl('17·meas16.phase',{cite:'the light-curve technique',mk:()=>({P:pick([3,4,5,6,8])}),
  say:(p,x,nm)=>'a changing star’s trial period is '+p.P+' days, and a picture is taken '+nm+' days after a chosen minimum; give its phase, the part after the whole number of periods',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.P&&n%p.P!==0?Q(n%p.P,p.P):null; },
  w:(x,p)=>{ const n=wh(x); return W_r17meas16(Q(n%p.P,p.P),[['the whole number of periods is given',Math.floor(n/p.P)],['the whole quotient is kept',Q(n,p.P)],['the days left over are given, not their share of a period',n%p.P],['the period is put over the time',Q(p.P,n)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.P+' = '+Math.floor(wh(x)/p.P)+' and '+qs(Q(wh(x)%p.P,p.P))+', so '+r});
sd('17·meas16.readings','17·meas16','ring sums, light ratios and times',()=>pick([pick([20,40,60,110,152,210]),pick([10,100,1000,10000]),pick([10,100,1000]),pick([100,1000]),pick([5,10,15,20]),pick([400,500,720,1000,1220]),pick([1,2,3,4]),pick([7,10,11,13,17,20,25])]));

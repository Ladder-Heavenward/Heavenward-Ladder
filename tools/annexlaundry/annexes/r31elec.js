/* 31·elec How Do You Pull a Pattern Out of Noisy Records? (electrical, rung 31). Techniques: trigger-average, reference,
   sliding-sum, strength, record-fit.
   Numbers only from the page: a 2 mV ring under noise of width 20 mV; 400 records divide the width by √400 = 20; five widths need
   (5 × 20/2)² = 2,500 taps; X = 1.2 µV and Y = −0.9 µV give A = 2√(X² + Y²) = 3 µV; the pattern (0, 1, 3, 1, 0) slid on itself
   peaks at 11 with 6 one shift off; sound at 1,200 m/s in the pipe, 100 m between sensors, a 25 ms delay puts the leak 35 m from
   the nearer sensor; fingers’ ratios add, 1 + 0.36 + 0.09; a model y = ay + bu settles at b/(1 − a), 10.1/0.2 ≈ 50°. Other
   widths, ratios, strengths, lengths and shares are cases (Y over X from whole right triangles).
   All techniques linked. */
//@nl
const W_r31elec=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r31elec=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* trigger-average: for a ring of height s under noise of width σ, five widths need (5σ/s)² records */
nl('31·elec.taps',{cite:'the trigger-average technique',mk:()=>({}),
  say:(p,x,nm)=>'a sensor’s noise has a width '+nm+' times the height of the ring it records, and records lined up on a trigger are averaged place by place; give how many records make the ring stand five noise widths high',
  f:x=>{ if(!(x.p>0)) return null; const r=qm(qm(x,x),Q(25)); return OK_r31elec(r)&&r.q===1?r:null; },
  w:x=>W_r31elec(qm(qm(x,x),Q(25)),[['the noise is taken to fall as one over the number of records, not its root',qm(x,Q(5))],['the five widths are not squared',qm(qm(x,x),Q(5))],['the five widths are left out',qm(x,x)]]),
  ln:(x,p,r)=>'N = (5 × '+qs(x)+')² = '+r});
/* sliding-sum: a pattern 1, k, 1 slid on itself adds to 1 + k² + 1 where it lines up */
nl('31·elec.peak',{cite:'the sliding-sum technique',mk:()=>({}),
  say:(p,x,nm)=>'a hiss pattern 0, 1, '+nm+', 1, 0 sits in two records at different delays; give the sliding sum at the shift where the two copies line up',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=30?Q(k*k+2):null; },
  w:x=>{ const k=wh(x); return k?W_r31elec(Q(k*k+2),[['the sum one shift off the peak is taken',Q(2*k)],['the middle is not squared',Q(k+2)],['the ends are left out',Q(k*k)]]):[]; },
  ln:(x,p,r)=>'1 · 1 + '+qs(x)+' · '+qs(x)+' + 1 · 1 = '+r});
/* strength: weights equal to the strengths make the sum's signal-to-noise power the sum of the fingers' */
nl('31·elec.fingers',{cite:'the strength technique',mk:()=>pick([{a:Q(1,2),b:Q(1,2)},{a:Q(2,3),b:Q(1,3)},{a:Q(1,2),b:Q(1,4)},{a:Q(1,3),b:Q(1,3)}]),
  say:(p,x,nm)=>'a receiver reads one bit at three delays: the direct path alone gives a signal-to-noise power of '+nm+', and two echoes have '+qs(p.a)+' and '+qs(p.b)+' of its strength, each with noise of the same width; give the signal-to-noise power when each finger is weighted by its strength and added',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(x,qa(Q(1),qa(qm(p.a,p.a),qm(p.b,p.b)))); return OK_r31elec(r)?r:null; },
  w:(x,p)=>{ const s=qa(Q(1),qa(p.a,p.b)); return W_r31elec(qm(x,qa(Q(1),qa(qm(p.a,p.a),qm(p.b,p.b)))),[['the fingers are added with equal weights',qd(qm(x,qm(s,s)),Q(3))],['the strengths are added, not squared',qm(x,s)],['the echoes are taken to add nothing',x],['the strengths are squared and the direct path left out',qm(x,qa(qm(p.a,p.a),qm(p.b,p.b)))]]); },
  ln:(x,p,r)=>qs(x)+' · (1 + ('+qs(p.a)+')² + ('+qs(p.b)+')²) = '+r});
/* record-fit: y = ay + bu with the heater fully on settles at b/(1 − a) */
nl('31·elec.settle',{cite:'the record-fit technique',mk:()=>({a:pick([Q(4,5),Q(1,2),Q(3,4),Q(2,3),Q(9,10)])}),
  say:(p,x,nm)=>'a model fitted to a kiln’s records keeps '+qs(p.a)+' of the heat above the room each minute and adds '+nm+' degrees for a minute with the heater fully on; give the temperature above the room at which it settles with the heater left on',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(x,qsub(Q(1),p.a)); return OK_r31elec(r)?r:null; },
  w:(x,p)=>W_r31elec(qd(x,qsub(Q(1),p.a)),[['the gain is divided by the share kept, not the share lost',qd(x,p.a)],['the gain is multiplied by the share lost',qm(x,qsub(Q(1),p.a))],['one minute’s rise is taken as the resting rise',x]]),
  ln:(x,p,r)=>'y = '+qs(x)+' ÷ (1 − '+qs(p.a)+') = '+r});
sd('31·elec.seed','31·elec','ratios, gains and pattern heights',()=>pick([pick([2,3,4,5,6]),pick([2,3,4,6,8,9,10,12]),pick([Q(3,2),Q(5,2),Q(1,2)]),pick([18,36,72])]));
//@st
const SI_r31elec=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OKS_r31elec=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r31elec(v);
const V_r31elec=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OKS_r31elec(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r31elec=(a,b)=>qa(a,qm(b,Q(-1)));
/* trigger-average: volts of noise width in one record to the width left after averaging N lined-up records, σ/√N */
const TW_r31elec=(x,n)=>V_r31elec(qd(x,Q(n)),[[qd(x,Q(n*n)),'the width is divided by the number of records, not its root'],[qm(x,Q(n)),'the noise is taken to grow with the records'],[x,'the noise is taken to be locked to the trigger, so none of it thins']]);
T('31·elec.thin','31·elec','volts','volts','the trigger-average technique',
  q=>{ const n=pk([2,4,5,10,20].filter(n=>OKS_r31elec(qd(q.v,Q(n)))&&TW_r31elec(q.v,n).length===3)); return n?{n}:null; },
  p=>'that is the width of a sensor’s noise in one record; '+(p.n*p.n)+' records, each lined up on the trigger that starts the repeat, are averaged place by place, and noise independent from record to record has its width divided by the root of the number of records: find the noise width of the average in volts',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>TW_r31elec(x,p.n));
/* reference: volts of the in-step average X to the swing's height A = 2√(X² + Y²), with Y a fixed share of X */
const RF_r31elec=[[Q(3,4),Q(5,4)],[Q(4,3),Q(5,3)],[Q(5,12),Q(13,12)],[Q(12,5),Q(13,5)]];
const RW_r31elec=(x,r,s)=>V_r31elec(qm(x,qm(s,Q(2))),[[qm(x,s),'the 2 is left off, so the average is taken as the height'],[qm(x,Q(2)),'only one reference is read, so the quarter-turn part is lost'],[qm(x,qm(qa(Q(1),r),Q(2))),'the two averages are added as plain numbers']]);
T('31·elec.amp','31·elec','volts','volts','the reference technique',
  q=>{ const c=pk(RF_r31elec.filter(([r,s])=>OKS_r31elec(qm(q.v,qm(s,Q(2))))&&RW_r31elec(q.v,r,s).length===3)); return c?{r:c[0],s:c[1]}:null; },
  p=>'that is X, the average of a record multiplied by its reference swing over many whole periods; the average against the reference a quarter turn on is Y, of size '+qs(p.r)+' of X, and the swing’s height is A = 2√(X² + Y²): find that height in volts',
  (p,x)=>qm(x,qm(p.s,Q(2))),
  (p,x)=>RW_r31elec(x,p.r,p.s));
/* sliding-sum: seconds of delay at the best match to metres from the nearer sensor, (L − vτ)/2 with v = 1,200 m/s */
const LK_r31elec=(x,L)=>qd(SUB_r31elec(Q(L),qm(x,Q(1200))),Q(2));
const LW_r31elec=(x,L)=>V_r31elec(LK_r31elec(x,L),[[SUB_r31elec(Q(L),qm(x,Q(1200))),'the difference is not halved'],[qm(x,Q(1200)),'the delay’s distance is read as the leak’s place'],[qd(qa(Q(L),qm(x,Q(1200))),Q(2)),'the place is measured from the far sensor']]);
T('31·elec.leak','31·elec','seconds','metres','the sliding-sum technique',
  (q,c)=>{ const L=pk([100,150,200,300].filter(L=>{ const d=LK_r31elec(q.v,L); return d.p>0&&qf(d)<L/2&&OKS_r31elec(d)&&LW_r31elec(q.v,L).length===3; })); return L?{L}:null; },
  p=>'that is the delay at which two pipe sensors’ records, slid along each other, match best, the hiss of a leak reaching the far sensor that much later; the sensors are '+p.L+' m apart along the pipe and sound runs along it at 1,200 m/s, so the leak lies (L − vτ)/2 from the nearer sensor: find that distance in metres',
  (p,x)=>LK_r31elec(x,p.L),
  (p,x)=>LW_r31elec(x,p.L));
//@src
S('31·elec.s_noise','31·elec','volts','a sensor’s noise width',()=>{ const n=pk([10,20,40,50,80]), w=pk(WHO); return {v:Q(n,1000),story:w+' records the noise of a sensor at '+AT()+': its width is '+n+' millivolts.'}; });
S('31·elec.s_delay','31·elec','seconds','a delay between two records',()=>{ const n=pk([5,10,20,25,40,50]), w=pk(WHO); return {v:Q(n,1000),story:w+' slides two pipe records along each other at '+AT()+': they match best at a delay of '+n+' milliseconds.'}; });

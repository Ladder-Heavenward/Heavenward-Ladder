/* 10·meas How Sure Is a Reading? (measuring instruments, rung 10). Techniques: resolution, scatter-and-lean, last-digit,
   rounding-spread, error-budget, repeat-and-reproduce.
   Numbers only from the page: a screw of pitch 0.5 mm and a thimble of 50 divisions (0.01 mm); ten readings adding to 24 μm above a
   block of known size, lean 2.4; a meter to 1999, half a percent of the reading plus two counts, a count of 0.01 V on the 20 V range
   and 0.1 V on the 200 V range; a step w hides a spread whose square is w²/12; unrelated spreads add by squares (0.4 and 0.3 make 0.5);
   six spreads over a tolerance band 20 μm wide, 15%. Other pitches, thimbles, blocks, spreads and bands are made-up cases. Spreads that
   are roots of non-squares are left as squares. No new units.
   All techniques linked. */
//@nl
const W_r10meas=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* rounding-spread: a reading rounded to a step w hides an error whose spread squared is w² ÷ 12 */
nl('10·meas.round',{cite:'the rounding-spread technique',mk:()=>({}),
  say:(p,x,nm)=>'a reading is rounded to a step of '+nm+' micrometres, so its error is spread evenly across the step; give the square of that spread, in square micrometres',
  f:x=>{ if(!qpos(x)) return null; const r=qd(qm(x,x),Q(12)); return r.p<=999&&r.q<=12?r:null; },
  w:x=>W_r10meas(qd(qm(x,x),Q(12)),[['half a step is taken as the spread',qd(qm(x,x),Q(4))],['the step is not squared',qd(x,Q(12))],['the step is read as a band of ± the step, over three',qd(qm(x,x),Q(3))],['the step’s square is given as it is',qm(x,x)]]),
  ln:(x,p,r)=>'spread² = w² ÷ 12 = '+qs(x)+'² ÷ 12 = '+r});
/* scatter-and-lean: the mean of n repeats less the known true size is the lean */
nl('10·meas.lean',{cite:'the scatter-and-lean technique',mk:()=>({n:pick([4,5,8,10]),t:pick([1,2,3])}),
  say:(p,x,nm)=>p.n+' repeated readings of a block whose true size is '+p.t+' micrometre'+(p.t===1?'':'s')+' above its nominal, each written as micrometres above the nominal, add to '+nm+'; give the instrument’s lean, in micrometres',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qa(qd(x,Q(p.n)),Q(-p.t)); return qpos(r)?r:null; },
  w:(x,p)=>W_r10meas(qa(qd(x,Q(p.n)),Q(-p.t)),[['the true size is not taken off the mean',qd(x,Q(p.n))],['the true size is taken off the sum, not the mean',qa(x,Q(-p.t))],['the true size is added to the mean',qa(qd(x,Q(p.n)),Q(p.t))],['the sum is divided by one fewer than the readings',qa(qd(x,Q(p.n-1)),Q(-p.t))]]),
  ln:(x,p,r)=>'lean = '+qs(x)+' ÷ '+p.n+' − '+p.t+' = '+r});
sd('10·meas.counts','10·meas','steps and sums of readings, in micrometres',()=>pick([pick([1,2,3,6,10,12]),pick([24,30,40,45,50,60])]));
//@st
const F_r10meas=a=>a.p/a.q, qlt_r10meas=(a,b)=>a.p*b.q<b.p*a.q;
const V_r10meas=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r10meas(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* resolution: a screw’s pitch to one thimble division, pitch ÷ divisions, in micrometres */
T('10·meas.div','10·meas','millimetres','micrometres','the resolution technique',
  q=>{ if(!(q.v.p>0)||F_r10meas(q.v)>3) return null; const N=pk([50,100,25,20].filter(N=>nice(qm(q.v,Q(1000,N))))); return N?{N}:null; },
  p=>'that is the pitch of a micrometer’s screw, the gap one turn closes, and the thimble that turns it is ruled in '+p.N+' divisions round its edge; the resolution is the pitch over the divisions: find one division in micrometres',
  (p,x)=>qm(x,Q(1000,p.N)),
  (p,x)=>V_r10meas(qm(x,Q(1000,p.N)),[[qm(x,Q(p.N)),'the pitch is multiplied by the divisions'],[qm(x,Q(1000)),'the divisions are left out'],[qm(x,Q(100,p.N)),'a millimetre is taken as a hundred micrometres'],[qd(x,Q(p.N)),'the division is left in millimetres']]));
/* last-digit: a reading in volts to the meter’s doubt, half a percent of it plus two counts of the range’s last digit */
T('10·meas.doubt','10·meas','volts','millivolts','the last-digit technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const v=F_r10meas(q.v), R=[2,20,200].find(R=>v<R*0.9995); if(!R) return null; return {R,c:R/2}; },
  p=>'that is a reading on a digital meter’s '+p.R+' V range, whose display runs up to 1999, so one count of its last digit is '+p.c+' millivolt'+(p.c===1?'':'s')+'; the maker gives its doubt as half a percent of the reading plus two counts: find the doubt in millivolts',
  (p,x)=>qa(qm(x,Q(5)),Q(2*p.c)),
  (p,x)=>V_r10meas(qa(qm(x,Q(5)),Q(2*p.c)),[[qm(x,Q(5)),'the counts are left out'],[qa(qm(x,Q(5)),Q(p.c)),'one count is added, not two'],[qa(qm(x,Q(50)),Q(2*p.c)),'half a percent is taken as five percent'],[Q(2*p.c),'the share of the reading is left out']]));
/* error-budget: one cause’s spread and an unrelated one to the total, the root of the sum of squares */
T('10·meas.budget','10·meas','micrometres','micrometres','the error-budget technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r10meas(q.v)>1000) return null; const m=pk([[Q(4,3),Q(5,3)],[Q(3,4),Q(5,4)],[Q(12,5),Q(13,5)],[Q(5,12),Q(13,12)],[Q(8,15),Q(17,15)],[Q(15,8),Q(17,8)]].filter(([a,b])=>nice(qm(q.v,a))&&nice(qm(q.v,b)))); return m?{k:qm(q.v,m[0]),t:qm(q.v,m[1])}:null; },
  p=>'that is the spread of one cause in an error budget, and a second cause, unrelated to it, has a spread of '+qs(p.k)+' micrometres; unrelated spreads add by their squares, then the square root is taken: find the total spread in micrometres',
  (p,x)=>p.t,
  (p,x)=>V_r10meas(p.t,[[qa(x,p.k),'the spreads are added straight'],[qa(qm(x,x),qm(p.k,p.k)),'the square root is not taken'],[qlt_r10meas(x,p.k)?p.k:x,'the larger spread alone is taken'],[qm(p.t,Q(2)),'the stated doubt, twice the total, is given']]));
/* repeat-and-reproduce: a system’s spread to its share of the tolerance band, six spreads over the band, in percent */
T('10·meas.grr','10·meas','micrometres','percent','the repeat-and-reproduce technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const T0=pk([20,10,40,50,30,60].filter(T0=>{ const v=qm(q.v,Q(600,T0)); return nice(v)&&F_r10meas(v)<=100; })); return T0?{T:T0}:null; },
  p=>'that is the spread of a whole measuring system, repeatability and reproducibility added by their squares, and it checks parts whose tolerance band is '+p.T+' micrometres wide; the system is judged by six spreads as a share of the band: find that share in percent',
  (p,x)=>qm(x,Q(600,p.T)),
  (p,x)=>V_r10meas(qm(x,Q(600,p.T)),[[qm(x,Q(100,p.T)),'one spread is used, not six'],[qm(x,Q(1200,p.T)),'the band is taken as half its width, the ± figure'],[qm(x,Q(300,p.T)),'three spreads are used, not six'],[qm(x,Q(6)),'the band is left out']]));
//@src
S('10·meas.s_sys','10·meas','micrometres','a measuring system’s spread',()=>{ const n=pk([Q(1,2),Q(1),Q(2),Q(3,10),Q(2,5),Q(3,2),Q(3)]), w=pk(WHO); return {v:n,story:w+' works out a micrometer’s spread from a study of repeat readings at '+AT()+': '+qs(n)+' micrometre'+(n.p===1&&n.q===1?'':'s')+'.'}; });
S('10·meas.s_batt','10·meas','volts','a battery on a digital meter',()=>{ const n=pk([Q(3,2),Q(9),Q(12),Q(6),Q(24),Q(48),Q(1,2)]), w=pk(WHO); return {v:n,story:w+' reads a battery on a digital meter at '+AT()+': '+qs(n)+' volts.'}; });
S('10·meas.s_pitch','10·meas','millimetres','a micrometer’s screw',()=>{ const n=pk([Q(1,2),Q(1,2),Q(1),Q(1,4)]), w=pk(WHO); return {v:n,story:w+' looks up the pitch of a micrometer’s screw at '+AT()+': '+qs(n)+' mm a turn.'}; });

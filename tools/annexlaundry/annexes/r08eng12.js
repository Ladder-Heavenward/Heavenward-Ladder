/* 8·eng12 How Does a Field Hold a Memory? (engineering, rung 8). Techniques: two-set-point, half-push, moving-mark, held-state.
   Numbers only from the page: a ring set at 4 A and cleared at −4 A, holding for |I| < 4; a frame of 64 rows and 64 columns, 128 wires
   to 4096 rings; half pushes below the lowest flip value and two together reaching the highest; a tape at 50 mm a second, reversals
   0.001 s apart make a 0.05 mm mark; a gap of 0.002 mm gives at least 0.00004 s and at most 25,000 reversals a second; a plain relay
   of 2 W held all day against 20 latching pulses of 0.05 s. Other flip values, frame sizes, speeds, gaps and counts are made-up cases.
   All techniques linked. */
//@nl
const W_r08eng12=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* two-set-point: set at +c, cleared at −c, so the hold band runs from −c to +c */
nl('8·eng12.band',{cite:'the two-set-point technique',mk:()=>({}),
  say:(p,x,nm)=>'a ring of hard steel is set by a push of '+nm+' amps one way and cleared by the same push the other way; give the width of its hold band, the pushes from −c to +c that leave it as it is, in amps',
  f:x=>qpos(x)&&qlt(x,Q(400))?qm(x,Q(2)):null,
  w:x=>W_r08eng12(qm(x,Q(2)),[['the band is taken to run from 0 to the flip value only',x],['the band is taken as half the flip value',qd(x,Q(2))],['each end is doubled as well as the band',qm(x,Q(4))]]),
  ln:(x,p,r)=>'width = c − (−c) = 2 × '+qs(x)+' = '+r});
/* half-push: n rows by n columns, a ring at every crossing */
nl('8·eng12.rings',{cite:'the half-push technique',mk:()=>({}),
  say:(p,x,nm)=>'a core store’s frame has '+nm+' row wires and as many column wires, with a ring where each row crosses each column; give how many rings it holds',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=31?Q(n*n):null; },
  w:x=>{ const n=wh(x); return W_r08eng12(Q(n*n),[['the wires are counted, not the crossings',Q(2*n)],['one row of rings is counted',Q(n)],['each ring is counted once for its row and once for its column',Q(2*n*n)],['the rings are taken as rows plus columns, less one',Q(2*n-1)]]); },
  ln:(x,p,r)=>'rings = rows × columns = '+qs(x)+' × '+qs(x)+' = '+r});
/* half-push: a frame of n rings, k to a row, needs n ÷ k row wires and k column wires: wires add, places multiply */
nl('8·eng12.wires',{cite:'the half-push technique',mk:()=>({k:pick([2,3,4,4,5,8])}),
  say:(p,x,nm)=>'a core store’s frame holds '+nm+' rings, '+p.k+' to a row, one where each row wire crosses each column wire; give how many row and column wires reach them',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2*p.k&&n%p.k===0&&n<=9000?Q(n/p.k+p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r08eng12(Q(n/p.k+p.k),[['only the row wires are counted',Q(n/p.k)],['a wire is taken for every ring',Q(n)],['the row and column counts are multiplied, as the rings are',Q(n)],['the frame is taken as square, '+p.k+' by '+p.k,Q(2*p.k)],['the column wires are counted twice',Q(n/p.k+2*p.k)],['each wire is counted once at each end',Q(2*(n/p.k+p.k))]]); },
  ln:(x,p,r)=>'rows = '+qs(x)+' ÷ '+p.k+', so wires = '+(wh(x)/p.k)+' + '+p.k+' = '+r});
sd('8·eng12.counts','8·eng12','flip values and frame sizes',()=>pick([pick([2,3,4,5,6]),pick([4,8,16,25,30]),pick([16,24,40,64,100,256])]));
//@st
const V_r08eng12=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||qf(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* half-push: the highest flip value among the rings to the least half push, half of it */
T('8·eng12.half','8·eng12','amps','amps','the half-push technique',
  (q,c)=>nice(qd(q.v,Q(2)))&&qf(q.v)<=1000?{}:null,
  ()=>'that is the highest flip value among the rings of a core store; a ring is chosen by a half push along its row wire and the same along its column wire, and the two together must reach the highest flip value: find the least half push, in amps',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V_r08eng12(qd(x,Q(2)),[[x,'one wire is given the whole push'],[qm(x,Q(2)),'the flip value is doubled, not halved'],[qd(x,Q(4)),'the push is halved twice, once for each wire']]));
/* moving-mark: milliseconds between reversals to micrometres of mark, speed × time (a millimetre a second for a millisecond is a micrometre) */
T('8·eng12.mark','8·eng12','milliseconds','micrometres','the moving-mark technique',
  (q,c)=>{ const v=pk([25,50,100,200].filter(v=>nice(qm(q.v,Q(v)))&&qf(q.v)*v<=60000)); return v?{v}:null; },
  p=>'that is the time between reversals of the current in a tape head, and the tape runs past at '+p.v+' mm a second; a mark’s length is the speed times that time, and a millimetre a second for a millisecond is a micrometre: find the mark’s length in micrometres',
  (p,x)=>qm(x,Q(p.v)),
  (p,x)=>V_r08eng12(qm(x,Q(p.v)),[[qd(qm(x,Q(p.v)),Q(1000)),'the length is left in millimetres'],[qd(x,Q(p.v)),'the time is divided by the speed'],[qd(Q(p.v),x),'the speed is divided by the time'],[qm(x,Q(2*p.v)),'a mark is taken to last two reversals']]));
/* moving-mark: micrometres of head gap to the shortest microseconds between reversals, gap over speed */
T('8·eng12.gap','8·eng12','micrometres','microseconds','the moving-mark technique',
  (q,c)=>{ const v=pk([25,50,100,200].filter(v=>{ const t=qd(qm(q.v,Q(1000)),Q(v)); return nice(t)&&qf(t)<=60000; })); return v?{v}:null; },
  p=>'that is the width of a tape head’s gap, and a mark must be at least as long as the gap; the tape runs at '+p.v+' mm a second, so the shortest time between reversals is the gap over the speed, and a micrometre at a millimetre a second takes a millisecond, 1,000 microseconds: find that time in microseconds',
  (p,x)=>qd(qm(x,Q(1000)),Q(p.v)),
  (p,x)=>V_r08eng12(qd(qm(x,Q(1000)),Q(p.v)),[[qd(x,Q(p.v)),'the time is left in milliseconds'],[qm(x,Q(p.v)),'the gap is multiplied by the speed'],[qd(Q(1000*p.v),x),'the speed is put over the gap'],[qd(qm(x,Q(2000)),Q(p.v)),'a mark is taken to need twice the gap']]));
/* moving-mark: the shortest microseconds between reversals to the most reversals a second */
T('8·eng12.rate','8·eng12','microseconds','hertz','the moving-mark technique',
  (q,c)=>{ const r=qd(Q(1000000),q.v); return nice(r)&&qf(r)<=99999&&qf(q.v)>=20?{}:null; },
  ()=>'that is the shortest time between reversals a tape head can use; the most reversals in a second is a second over that time, and a second is a million microseconds: find the most reversals a second, in hertz',
  (p,x)=>qd(Q(1000000),x),
  (p,x)=>V_r08eng12(qd(Q(1000000),x),[[qd(Q(1000),x),'a second is taken as a thousand microseconds'],[qd(Q(500000),x),'each mark is taken to need two reversals'],[qd(Q(100000),x),'a second is taken as a hundred thousand microseconds'],[qd(Q(2000000),x),'each reversal is counted twice']]));
/* held-state: watts of a plain relay's coil to the joules it uses held in for h hours */
T('8·eng12.hold','8·eng12','watts','joules','the held-state technique',
  (q,c)=>{ const h=pk([1,2,3,4,5,6,8,10,12].filter(h=>nice(qm(q.v,Q(3600*h)))&&qf(q.v)*3600*h<=99999)); return h?{h}:null; },
  p=>'that is the power a plain relay’s coil draws, and it must keep current in its coil the whole time it is held in, here '+p.h+' hour'+(p.h===1?'':'s')+'; the energy is the power times the time held, an hour being 3,600 seconds: find it in joules',
  (p,x)=>qm(x,Q(3600*p.h)),
  (p,x)=>V_r08eng12(qm(x,Q(3600*p.h)),[[qm(x,Q(p.h)),'the hours are not turned into seconds'],[qm(x,Q(60*p.h)),'the hours are turned into minutes, not seconds'],[qd(Q(3600*p.h),x),'the time is divided by the power']]));
/* held-state: watts of a latching relay's coil to the joules of n pulses of a twentieth of a second */
T('8·eng12.latch','8·eng12','watts','joules','the held-state technique',
  (q,c)=>{ const n=pk([2,4,10,20,40].filter(n=>nice(qm(q.v,Q(n,20)))&&qf(q.v)*n<=60000)); return n?{n}:null; },
  p=>'that is the power a latching relay’s coil draws while it is pulsed; each pulse lasts a twentieth of a second, it is pulsed '+p.n+' times, and between pulses a magnet holds it with no current: find the energy used, in joules',
  (p,x)=>qm(x,Q(p.n,20)),
  (p,x)=>V_r08eng12(qm(x,Q(p.n,20)),[[qm(x,Q(p.n)),'the length of a pulse is left out'],[qd(x,Q(20)),'only one pulse is counted'],[qm(x,Q(20*p.n)),'the power is multiplied by 20, not divided']]));
//@src
S('8·eng12.s_ring','8·eng12','amps','the flip values of a core frame',()=>{ const n=pk([2,3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' tests the rings of a teaching core frame at '+AT()+': the highest flip value among them is '+n+' amps.'}; });
S('8·eng12.s_coil','8·eng12','watts','a relay’s coil',()=>{ const n=pk([1,2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' reads the coil of a relay for garden lights at '+AT()+': it draws '+n+' watt'+(n===1?'':'s')+'.'}; });
S('8·eng12.s_gap','8·eng12','micrometres','a tape head’s gap',()=>{ const n=pk([1,2,4,5,10]), w=pk(WHO); return {v:Q(n),story:w+' looks up the gap of a tape recorder’s head at '+AT()+': '+n+' micrometre'+(n===1?'':'s')+' wide.'}; });
S('8·eng12.s_rev','8·eng12','milliseconds','reversals in a tape head',()=>{ const n=pk([1,2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' sets a recorder at '+AT()+' to reverse its head current every '+n+' millisecond'+(n===1?'':'s')+'.'}; });

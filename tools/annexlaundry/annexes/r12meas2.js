/* 12·meas2 How Do You Know a Surface Is Level? (measuring instruments, rung 12). Techniques: fine-level, two-pot, sweeping-laser,
   held-pendulum, halving-level, return-telescope, tilt-walk. Numbers only from the page: a division 0.02 mm in a metre; bubble ends 2.5
   left and 4.5 right, middle 1.0; end for end 1.0 right and 0.6 left, tilt 0.8, fault 0.2; rise 0.8 × 0.02 × 1.5; pots 1.675 and 1.525,
   d 1.600, z 0.075; water 0.0002 of its height a degree (0.5 m dip, 2 degrees: 0.2 mm); laser 0.144 true difference, beside A 1.300,
   B should read 1.156; halving 8 turns to 1 after three; return telescope shift twice the slope times the focus (300 mm); tilt walk
   heights 2 to 6 over eight steps, end line 0.75 a step. Other readings, slopes, dips and spacings are made-up cases of the same rules.
   No link: the held-pendulum technique (its zero is found by the same turn-round halving as the fine-level links, and the current per
   tilt is set by known tilts the page gives no numbers for). */
//@nl
const D_r12meas2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!qpos(q)||!sm(q)||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* fine-level: the middle of the bubble, half the gap between its ends' readings */
nl('12·meas2.mid',{cite:'the fine-level technique',mk:()=>({r:pick([Q(3),Q(4),Q(5),Q(6),Q(9,2)])}),
  say:(p,x,nm)=>'the bubble of a fine level has its left end '+nm+' divisions left of the centre and its right end '+qs(p.r)+' divisions right of it; give how many divisions right of the centre its middle stands',
  f:(x,p)=>qpos(x)&&qlt(x,p.r)?qm(qsub(p.r,x),Q(1,2)):null,
  w:(x,p)=>D_r12meas2(qm(qsub(p.r,x),Q(1,2)),[['the two ends are added, not taken apart',qm(qa(p.r,x),Q(1,2))],['the gap is not halved',qsub(p.r,x)],['the right end alone is read',p.r],['the left end alone is read',x]]),
  ln:(x,p,r)=>'('+qs(p.r)+' − '+qs(x)+') ÷ 2 = '+r});
/* fine-level: turned end for end, half the difference of the readings is the surface's tilt */
nl('12·meas2.turn',{cite:'the fine-level technique',mk:()=>({r:pick([Q(1,5),Q(2,5),Q(3,5),Q(1,2),Q(1)])}),
  say:(p,x,nm)=>'a fine level reads '+nm+' divisions to the right, and turned end for end on the same spot it reads '+qs(p.r)+' to the left; give the tilt of the surface, in divisions',
  f:(x,p)=>qpos(x)?qm(qa(x,p.r),Q(1,2)):null,
  w:(x,p)=>D_r12meas2(qm(qa(x,p.r),Q(1,2)),[['half the sum of the signed readings, the level’s own fault, is given',qlt(p.r,x)?qm(qsub(x,p.r),Q(1,2)):qm(qsub(p.r,x),Q(1,2))],['the difference is not halved',qa(x,p.r)],['the first reading alone is taken',x]]),
  ln:(x,p,r)=>'('+qs(x)+' − (−'+qs(p.r)+')) ÷ 2 = '+r});
/* two-pot: B less A read twice, pots swapped; half the sum is the height, the pots' offset cancels */
nl('12·meas2.pots',{cite:'the two-pot technique',mk:()=>({z:pick([25,50,75,100])}),
  say:(p,x,nm)=>'with pot two on B, the reading of B less A comes to '+nm+' micrometres; with the pots swapped it comes to '+(x?qs(qsub(x,Q(2*p.z))):'')+'; give how much higher B is, in micrometres',
  f:(x,p)=>{ const n=wh(x); return n&&n>2*p.z&&n<=999?Q(n-p.z):null; },
  w:(x,p)=>D_r12meas2(Q(x.p-p.z),[['the first reading is taken alone',x],['the second reading is taken alone',Q(x.p-2*p.z)],['half the difference, the pots’ offset, is given',Q(p.z)],['the two readings are added and not halved',Q(2*x.p-2*p.z)]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+(x.p-2*p.z)+') ÷ 2 = '+r});
/* tilt-walk: the straight line joining the ends rises by an equal share each step */
nl('12·meas2.endline',{cite:'the tilt-walk technique',mk:()=>({n:8,k:pick([1,2,3,5,6,7])}),
  say:(p,x,nm)=>'a tilt walk of '+p.n+' steps along a surface ends '+nm+' micrometres higher than it starts; give how high the straight line joining the two ends stands at step '+p.k+', in micrometres',
  f:(x,p)=>qpos(x)?qm(x,Q(p.k,p.n)):null,
  w:(x,p)=>D_r12meas2(qm(x,Q(p.k,p.n)),[['one step’s rise is given',qm(x,Q(1,p.n))],['the end height is taken as the rise each step',qm(x,Q(p.k))],['the steps are counted from the far end',qm(x,Q(p.n-p.k,p.n))],['the line is taken to rise half the end height by each step',qm(x,Q(p.k,2))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.k+'/'+p.n+' = '+r});
sd('12·meas2.counts','12·meas2','divisions on a level and micrometres of height',()=>pick([pick([Q(1),Q(2),Q(1,2),Q(3,2),Q(4,5),Q(6,5)]),pick([160,200,240,300,400,600]),pick([6,8,12,16,24])]));
//@st
const OK_r12meas2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r12meas2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r12meas2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r12meas2=a=>a.p/a.q, DS_r12meas2=a=>String(+(a.p/a.q).toFixed(4));
/* fine-level: a length of bed to its rise, divisions of tilt × 0.02 mm a metre × the length */
T('12·meas2.rise','12·meas2','metres','millimetres','the fine-level technique',
  q=>{ if(F_r12meas2(q.v)>100) return null; const d=pk([Q(4,5),Q(1,2),Q(1),Q(2),Q(3,2),Q(5,2)].filter(d=>OK_r12meas2(qm(q.v,qm(d,Q(1,50))),'millimetres'))); return d?{d}:null; },
  p=>'that is a length along a machine bed or a floor, and a fine level whose division is a slope of 0.02 mm in a metre shows a tilt of '+DS_r12meas2(p.d)+' division'+(qe(p.d,Q(1))?'':'s')+' along it: find the rise over that length, in millimetres',
  (p,x)=>qm(x,qm(p.d,Q(1,50))),
  (p,x)=>V_r12meas2(qm(x,qm(p.d,Q(1,50))),'millimetres',[[qm(p.d,Q(1,50)),'the length of the bed is left out'],[qm(x,Q(1,50)),'the divisions are left out'],[qm(x,qm(p.d,Q(1,5))),'a division is taken as 0.2 mm in a metre'],[qm(x,qm(p.d,Q(20))),'the slope is taken in millimetres a millimetre']]));
/* two-pot: a hose's dip below the pots to the error from one warmer side, dip × 0.0002 × degrees, in millimetres */
T('12·meas2.hose','12·meas2','metres','millimetres','the two-pot technique',
  q=>{ if(F_r12meas2(q.v)>5) return null; const t=pk([1,2,3,4,5].filter(t=>OK_r12meas2(qm(q.v,Q(t,5)),'millimetres'))); return t?{t}:null; },
  p=>'that is how far the hose joining two pots of still water dips below them, and the water on one side of the dip is '+p.t+' degree'+(p.t===1?'':'s')+' warmer than on the other; water grows by about 0.0002 of its height for each degree, so the warm side stands higher: find the error put into the reading, in millimetres',
  (p,x)=>qm(x,Q(p.t,5)),
  (p,x)=>V_r12meas2(qm(x,Q(p.t,5)),'millimetres',[[qm(x,Q(p.t,5000)),'the error is left in metres'],[qm(x,Q(1,5)),'the degrees are left out'],[qm(x,Q(2*p.t,5)),'the warm side is counted on both sides of the dip'],[qm(x,Q(p.t,50)),'the growth is read a place out']]));
/* sweeping-laser: the true difference from halfway, taken from the reading beside the first staff, is what the far staff should read */
T('12·meas2.far','12·meas2','millimetres','millimetres','the sweeping-laser technique',
  q=>{ if(F_r12meas2(q.v)>500) return null; const r=pk([600,700,800,900,950].filter(r=>F_r12meas2(q.v)<r&&OK_r12meas2(qa(Q(r),qn(q.v)),'millimetres'))); return r?{r}:null; },
  p=>'that is how much lower the far staff stands than the near one, found by a sweeping laser set halfway between them; set up beside the near staff, the beam reads '+p.r+' mm on it: find what the far staff should read, in millimetres',
  (p,x)=>qa(Q(p.r),qn(x)),
  (p,x)=>V_r12meas2(qa(Q(p.r),qn(x)),'millimetres',[[qa(Q(p.r),x),'the difference is added: the lower staff is read higher on'],[Q(p.r),'the far staff is taken to read as the near one'],[x,'the true difference is taken as the reading'],[qa(Q(p.r),qn(qm(x,Q(2)))),'the difference is taken off twice']]),{par:1});
/* halving-level: the stretch of screw turns that traps the level setting, after k halvings */
T('12·meas2.halve','12·meas2','turns','turns','the halving-level technique',
  q=>{ if(F_r12meas2(q.v)>40) return null; const k=pk([1,2,3,4].filter(k=>OK_r12meas2(qm(q.v,Q(1,Math.pow(2,k))),'turns'))); return k?{k}:null; },
  p=>'that is the width of the stretch of screw turns between a setting where a tilt chip reads below level and one where it reads above; the controller halves the stretch '+(p.k===1?'once':p.k+' times')+', each time keeping the half whose ends still disagree in sign: find the width left, in turns',
  (p,x)=>qm(x,Q(1,Math.pow(2,p.k))),
  (p,x)=>V_r12meas2(qm(x,Q(1,Math.pow(2,p.k))),'turns',[[qm(x,Q(1,2*p.k)),'the stretch is shared out by the halvings, not halved each time'],[qm(x,Q(1,Math.pow(2,p.k+1))),'one halving too many is made'],[p.k>1?qm(x,Q(1,Math.pow(2,p.k-1))):null,'one halving is left out'],[qm(x,Q(Math.pow(2,p.k))),'the stretch is doubled each time']]));
/* return-telescope: a lens's focus distance to the shift of the returned cross, twice the slope × the focus */
T('12·meas2.mirror','12·meas2','millimetres','micrometres','the return-telescope technique',
  q=>{ const f=F_r12meas2(q.v); if(f<50||f>2000) return null; const s=pk([2,4,5,10,20].filter(s=>OK_r12meas2(qm(q.v,Q(2*s,1000)),'micrometres'))); return s?{s}:null; },
  p=>'that is the focus distance of a return telescope’s lens, and the mirror on the table tilts by a slope of '+p.s+' micrometres in a metre; the returned beam turns by twice the tilt, so the cross moves by twice the slope times the focus distance: find its shift, in micrometres',
  (p,x)=>qm(x,Q(2*p.s,1000)),
  (p,x)=>V_r12meas2(qm(x,Q(2*p.s,1000)),'micrometres',[[qm(x,Q(p.s,1000)),'the beam is taken to turn by the tilt, not twice it'],[qm(x,Q(2*p.s)),'the focus is not turned into metres'],[qm(x,Q(4*p.s,1000)),'the doubling is made twice, once for each pass of the beam'],[qm(x,Q(p.s,2000)),'the slope is halved instead of doubled']]));
/* tilt-walk: a bridge's foot spacing to the rise over one step, the tilt's slope × the spacing */
T('12·meas2.step','12·meas2','millimetres','micrometres','the tilt-walk technique',
  q=>{ const f=F_r12meas2(q.v); if(f<50||f>1000) return null; const s=pk([5,10,20,25,50].filter(s=>OK_r12meas2(qm(q.v,Q(s,1000)),'micrometres'))); return s?{s}:null; },
  p=>'that is the spacing of the two feet of a small bridge stepped along a surface, and at one step it reads a tilt of '+p.s+' micrometres in a metre: find the rise over that step, in micrometres',
  (p,x)=>qm(x,Q(p.s,1000)),
  (p,x)=>V_r12meas2(qm(x,Q(p.s,1000)),'micrometres',[[qm(x,Q(p.s)),'the spacing is not turned into metres'],[qm(x,Q(2*p.s,1000)),'the tilt is doubled, as for a mirror’s beam'],[qm(x,Q(p.s,100)),'the spacing is read a place out']]));
//@src
S('12·meas2.s_bed','12·meas2','metres','a lathe bed',()=>{ const n=pk([[Q(3,2),'1.5'],[Q(2),'2'],[Q(5,2),'2.5'],[Q(3),'3'],[Q(1),'1']]), w=pk(WHO); return {v:n[0],story:w+' sets up a lathe at '+AT()+': its bed is '+n[1]+' m long.'}; });
S('12·meas2.s_lens','12·meas2','millimetres','a return telescope’s lens',()=>{ const n=pk([200,250,300,400,500]), w=pk(WHO); return {v:Q(n),story:w+' reads the maker’s plate on a return telescope at '+AT()+': its lens has a focus of '+n+' mm.'}; });

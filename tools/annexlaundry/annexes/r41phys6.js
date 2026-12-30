/* 41·phys6 How Does One Atom Trade Energy With Light? (physics, quantum). Techniques: moved-change, one-ringing, refused-crossing,
   lopsided-line, two-beam, two-pulse, pole-step. Numbers only from the page: pairs |up, n⟩, |down, n + 1⟩ split by 2ħg√(n + 1), N
   atoms swap at g√N; two levels joined by Δ never closer than 2Δ; the line (q + ε)²/(1 + ε²) with top 1 + q² at ε = 1/q; rubidium
   near 780 nm, atoms at hundreds of metres a second, each beam shifted by v/λ, opposite ways for the two beams; fringes 1/T apart,
   the middle one 1/(2T) wide; a beam clock with boxes a metre apart and atoms at 100 m/s has T = 10 ms; flux caught in steps of
   h/2e by pairs, every charge a whole number of h/Φ_m. Other wavelengths and speeds are said as cases.
   No link: the moved-change technique, which works on grids and brackets; its only numbers are the cos and sin of the angle turned. */
//@nl
const K3_r41phys6=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r41phys6=v=>v&&v.p>0&&v.p<=999&&v.q<=12?v:null;
const SQ_r41phys6=n=>{ const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
/* one-ringing: the pair |up, n⟩, |down, n + 1⟩ swaps its quantum at a pace √(n + 1) times the empty box's */
nl('41·phys6.pace',{cite:'the one-ringing technique',mk:()=>({}),
  say:(p,x,nm)=>'an atom of two levels sits up in a box of one ringing at its own pace, the box holding '+nm+' quanta; give how many times faster the quantum swaps than with the box empty',
  f:x=>{ const n=wh(x), r=n?SQ_r41phys6(n+1):null; return n&&n>=3&&r?Q(r):null; },
  w:x=>{ const n=wh(x), r=SQ_r41phys6(n+1), s=SQ_r41phys6(n); return K3_r41phys6(Q(r),[['the root is left off',Q(n+1)],['the split of the stretches, twice the pace, is given',Q(2*r)],['the quanta n are used, not n + 1',s?Q(s):Q(n)]]); },
  ln:(x,p,r)=>'√('+qs(x)+' + 1) = '+r});
/* one-ringing: N atoms in one box swap a single quantum at g√N */
nl('41·phys6.atoms',{cite:'the one-ringing technique',mk:()=>({}),
  say:(p,x,nm)=>'a box of one ringing holds '+nm+' alike atoms of two levels at its own pace, and they share a single quantum with it; give how many times faster it swaps than with one atom',
  f:x=>{ const n=wh(x), r=n?SQ_r41phys6(n):null; return n&&n>=4&&r?Q(r):null; },
  w:x=>{ const n=wh(x), r=SQ_r41phys6(n); return K3_r41phys6(Q(r),[['the root is left off',Q(n)],['the pace is taken to fall as the atoms share it',Q(1,r)],['the split, twice the pace, is given',Q(2*r)]]); },
  ln:(x,p,r)=>'√'+qs(x)+' = '+r});
/* refused-crossing: two levels joined by Δ never come closer than 2Δ */
nl('41·phys6.gap',{cite:'the refused-crossing technique',mk:()=>({}),
  say:(p,x,nm)=>'two levels whose energies alone would cross are joined by Δ = '+nm+' in some unit of energy; give the least gap they keep, in that unit',
  f:x=>x&&x.p>0?OK_r41phys6(qm(x,Q(2))):null,
  w:x=>K3_r41phys6(qm(x,Q(2)),[['the join is taken as the gap',x],['the join is doubled twice',qm(x,Q(4))],['the join is halved',qm(x,Q(1,2))]]),
  ln:(x,p,r)=>'2Δ = 2 · '+qs(x)+' = '+r});
/* lopsided-line: the top of (q + ε)²/(1 + ε²) is 1 + q², at ε = 1/q */
nl('41·phys6.top',{cite:'the lopsided-line technique',mk:()=>({}),
  say:(p,x,nm)=>'a held state shares its result with a smooth background, the ratio of the two roads being q = '+nm+'; give the top of the line (q + ε)²/(1 + ε²), against the background as 1',
  f:x=>x&&x.p>0?OK_r41phys6(qa(Q(1),qm(x,x))):null,
  w:x=>K3_r41phys6(qa(Q(1),qm(x,x)),[['the 1 is left off',qm(x,x)],['1 and q are added before squaring',qm(qa(Q(1),x),qa(Q(1),x))],['q is not squared',qa(Q(1),x)],['the line’s value at the centre, ε = 0, is given',qm(x,x)]]),
  ln:(x,p,r)=>'1 + ('+qs(x)+')² = '+r});
/* lopsided-line: the line's height at a miss of ε half widths */
nl('41·phys6.at',{cite:'the lopsided-line technique',mk:()=>({q:pick([1,2,3])}),
  say:(p,x,nm)=>'a lopsided line has ratio of roads q = '+p.q+'; the light’s energy misses the held state by '+nm+' half widths above it: give the height (q + ε)²/(1 + ε²), against the background as 1',
  f:(x,p)=>x&&x.p>0?OK_r41phys6(qd(qm(qa(Q(p.q),x),qa(Q(p.q),x)),qa(Q(1),qm(x,x)))):null,
  w:(x,p)=>{ const t=qa(Q(p.q),x), b=qa(Q(1),qm(x,x)), m=qsub(Q(p.q),x); return K3_r41phys6(qd(qm(t,t),b),[['the bottom is left off',qm(t,t)],['the trough side, −ε, is used',qd(qm(m,m),b)],['the plain bump 1/(1 + ε²) is used',qi(b)],['q is not squared with ε',qd(qa(Q(p.q),qm(x,x)),b)],['no squares are taken',qd(t,qa(Q(1),x))]]); },
  ln:(x,p,r)=>'('+p.q+' + '+qs(x)+')² ÷ (1 + ('+qs(x)+')²) = '+r});
/* pole-step: flux in steps of h/e counted in the superconductor's steps of h/2e */
nl('41·phys6.ring',{cite:'the pole-step technique',mk:()=>({}),
  say:(p,x,nm)=>'a flux of '+nm+' times h/e is caught in a ring of superconductor, whose current is carried by pairs of electrons; give how many steps of h/2e it holds',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=499?Q(2*n):null; },
  w:x=>{ const n=wh(x); return K3_r41phys6(Q(2*n),[['the pair’s charge is put on top, so the steps are taken as twice as big',Q(n,2)],['the steps of a single electron are counted',Q(n)],['the pair is counted twice',Q(4*n)]]); },
  ln:(x,p,r)=>qs(x)+' · (h/e) ÷ (h/2e) = 2 · '+qs(x)+' = '+r});
/* pole-step: a pole of flux k h/e would allow charges only in steps of e/k */
nl('41·phys6.step',{cite:'the pole-step technique',mk:()=>({}),
  say:(p,x,nm)=>'a single magnet pole is supposed with total flux '+nm+' times h/e; give the smallest step any charge could come in, in units of the electron’s charge e, from qΦ_m = nh',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=12?Q(1,k):null; },
  w:x=>{ const k=wh(x); return K3_r41phys6(Q(1,k),[['the flux is taken as the step',Q(k)],['the superconductor’s h/2e is used',Q(1,2*k)],['the 2 of the pair is put on top',Q(2,k)]]); },
  ln:(x,p,r)=>'q = h/Φ_m = e/'+qs(x)+', so '+r});
sd('41·phys6.counts','41·phys6','quanta, atoms, joins and ratios of roads',()=>pick([pick([3,8,15,24,48,99]),pick([4,9,16,25,36,100]),pick([1,2,3,Q(1,2),Q(1,3)])]));
//@st
const IV_r41phys6=v=>Q(v.q,v.p);
const V3_r41phys6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* two-beam: an atom at v along counter-running beams of wavelength λ sees them 2v/λ apart */
T('41·phys6.beams','41·phys6','metres a second','hertz','the two-beam technique',
  q=>{ const l=pk([400,500,640,800,1000].filter(l=>qf(q.v)<=2000&&nice(qm(q.v,Q(2000000000,l))))); return l?{l}:null; },
  p=>'that is an atom’s speed along two beams of light of wavelength '+p.l+' nm sent through a gas in opposite directions at one colour; each beam is shifted by the speed over the wavelength, one up and one down: find how far apart the two beams look to the atom, in hertz',
  (p,x)=>qm(x,Q(2000000000,p.l)),
  (p,x)=>V3_r41phys6(qm(x,Q(2000000000,p.l)),[[qm(x,Q(1000000000,p.l)),'one beam’s shift is given, not the gap between the two'],[qm(x,Q(4000000000,p.l)),'the gap is doubled again'],[qm(x,Q(500000000,p.l)),'the shift is halved, as if the beams shared it']]));
/* two-pulse: a beam clock's boxes L apart, atoms at v, so T = L/v between the pulses */
T('41·phys6.beam','41·phys6','metres','seconds','the two-pulse technique',
  q=>{ const v=pk([100,200,250].filter(v=>qf(q.v)>=0.05&&qf(q.v)<=5&&nice(qd(q.v,Q(v))))); return v?{v}:null; },
  p=>'that is the gap between the two microwave boxes of a beam clock, each giving the atoms half a flip, the atoms flying from one to the other at '+p.v+' metres a second: find the time between the two pulses in seconds',
  (p,x)=>qd(x,Q(p.v)),
  (p,x)=>V3_r41phys6(qd(x,Q(p.v)),[[qd(qm(x,Q(2)),Q(p.v)),'the atoms are taken there and back, as in a fountain'],[qd(x,Q(2*p.v)),'the time is halved, as if each box were half the way'],[qd(x,Q(10*p.v)),'the speed is taken in tenths']]));
/* two-pulse: the middle fringe is 1/(2T) wide */
T('41·phys6.fringe','41·phys6','seconds','hertz','the two-pulse technique',
  (q,c)=>{ const r=IV_r41phys6(qm(q.v,Q(2))); return qf(q.v)>0&&qf(q.v)<=0.5&&nice(r)?{}:null; },
  ()=>'that is the time between two short half-flip pulses given to an atom of a clock; the chance of a flip is ½(1 + cos δT), so the fringes are 1/T apart: find the width of the middle fringe, 1/(2T), in hertz',
  (p,x)=>IV_r41phys6(qm(x,Q(2))),
  (p,x)=>V3_r41phys6(IV_r41phys6(qm(x,Q(2))),[[IV_r41phys6(x),'the spacing of the fringes is given, not the middle one’s width'],[IV_r41phys6(qm(x,Q(4))),'the width is halved again, as if measured from the centre to one edge'],[qd(Q(2),x),'the 2 is put on top']]));
/* one-ringing: the coupling g, written as a frequency, to the split of the two peaks, 2g√(n + 1) */
T('41·phys6.split','41·phys6','hertz','hertz','the one-ringing technique',
  q=>{ const n=pk([0,3,8].filter(n=>nice(qm(q.v,Q(2*Math.round(Math.sqrt(n+1))))))); return n!=null?{n,r:Math.round(Math.sqrt(n+1))}:null; },
  p=>'that is the coupling g, written as a frequency, between a qubit and a box of one ringing at its own pace; the box holds '+(p.n===0?'no quanta':p.n+' quanta')+' and the pair of states splits by 2g√(n + 1): find how far apart the two peaks lie, in hertz',
  (p,x)=>qm(x,Q(2*p.r)),
  (p,x)=>V3_r41phys6(qm(x,Q(2*p.r)),[[qm(x,Q(p.r)),'the split is taken as g√(n + 1), half the gap'],[qm(x,Q(2*(p.n+1))),'the root is left off'],[qm(x,Q(2)),'the box is taken as empty'],[qm(x,Q(4*p.r)),'the split is doubled again'],[qm(x,Q(1,2)),'the coupling is taken as the whole split and halved']]));
//@src
S('41·phys6.s_gas','41·phys6','metres a second','a warm atom in a cell',()=>{ const n=pk([100,150,200,250,300]), w=pk(WHO); return {v:Q(n),story:w+' picks out one atom of warm rubidium in a glass cell at '+AT()+': it moves along the laser beam at '+n+' metres a second.'}; });
S('41·phys6.s_clock','41·phys6','seconds','the time between two pulses',()=>{ const n=pk([5,10,20,25,50,100]), w=pk(WHO); return {v:Q(n,1000),story:w+' sets the two pulses of an atomic clock at '+AT()+' '+n+' milliseconds apart.'}; });
S('41·phys6.s_box','41·phys6','metres','a beam clock',()=>{ const n=pk([1,2,3]), w=pk(WHO); return {v:Q(n),story:w+' measures the gap between the two microwave boxes of a beam clock at '+AT()+': '+n+' metre'+(n===1?'':'s')+'.'}; });

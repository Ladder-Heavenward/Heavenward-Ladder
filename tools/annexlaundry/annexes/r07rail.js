/* 7·rail How Does a Track Know a Train Is There? (trains, rung 7). Techniques: rail-circuit, axle-path, fall-to-danger, axle-tally.
   Numbers only from the page: a 6 V battery through a 10 Ω feed to a 20 Ω coil, 6/30 = 1/5 A, pull-in 3/20 A; the coil lets go below
   1/10 A, so below 2 V; the pair leaving 2 V is 5 Ω, the axle limit 100/15 = 20/3 Ω; four coaches on four axles, 16 in and 16 out.
   Other feeds, coils, batteries and coach counts are teaching cases.
   No link: the fall-to-danger technique sorts faults into safe and unsafe sides, which is not an amount. */
//@nl
const W3_r07rail=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* axle-tally: coaches each on k axles give the count a head adds */
nl('7·rail.axles',{cite:'the axle-tally technique',mk:()=>({k:pick([2,4,4,6])}),
  say:(p,x,nm)=>'a train of '+nm+' coaches, each on '+p.k+' axles, runs into a stretch past the counting head at its near end; give the count the head adds',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<=40?Q(n*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r07rail(Q(n*p.k),[['the coaches are counted, not their axles',n],['the axles are counted at both heads and added',2*n*p.k],['the axles a coach are added to the coaches',n+p.k],['the wheels are counted, two to an axle',2*n*p.k]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.k+' = '+r});
/* axle-tally: n axles in and k out leave n − k still in the stretch, and it is clear only at 0 */
nl('7·rail.tally',{cite:'the axle-tally technique',mk:()=>({k:pick([2,4,6,8,12,16])}),
  say:(p,x,nm)=>'an axle tally has counted '+nm+' axles into a stretch and '+p.k+' out at the far head; give the count it holds, which must be 0 before it calls the stretch clear',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.k&&n<=999?Q(n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r07rail(Q(n-p.k),[['the axles out are given, not those still in',p.k],['the axles out are added to those in',n+p.k],['only the axles in are counted',n]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.k+' = '+r});
sd('7·rail.counts','7·rail','coaches and axles counted',()=>pick([pick([1,2,3,4,5,6,8,10,12]),pick([16,20,24,32,40])]));
//@st
const D3_r07rail=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p/v.q>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SB_r07rail=(a,b)=>qa(a,qn(b));
/* rail-circuit: volts of the battery to amps through the coil, feed and coil in a row */
T('7·rail.feed','7·rail','volts','amps','the rail-circuit technique',
  q=>{ if(!(q.v.p>0)) return null; const o=[[10,20],[5,20],[10,40],[20,40],[4,8]].filter(([F,C])=>nice(qd(q.v,Q(F+C)))&&qf(q.v)<=2000); if(!o.length) return null; const m=pk(o); return {F:m[0],C:m[1]}; },
  p=>'that is the battery of a rail circuit, joined across the two rails at one end of a stretch through a feed resistor of '+p.F+' ohms; at the far end a relay coil of '+p.C+' ohms joins the rails, and the rails’ own resistance is small enough to leave out: find the current through the coil, in amps',
  (p,x)=>qd(x,Q(p.F+p.C)),
  (p,x)=>D3_r07rail(qd(x,Q(p.F+p.C)),[[qd(x,Q(p.C)),'the feed resistor is left out'],[qd(x,Q(p.F)),'the coil is left out'],[qd(x,Q(p.F*p.C,p.F+p.C)),'feed and coil are taken side by side, product over sum, not in a row'],[qm(x,Q(p.F+p.C)),'the voltage is multiplied by the resistance']]));
/* axle-path: amps of let-go current to the volts across the coil below which it lets go */
T('7·rail.letgo','7·rail','amps','volts','the axle-path technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>10) return null; const C=pk([20,40,10,100].filter(C=>nice(qm(q.v,Q(C))))); return C?{C}:null; },
  p=>'that is the let-go current of a track relay whose coil is '+p.C+' ohms; below it the relay lets go and the signal shows red: find the voltage across the coil below which it lets go, in volts',
  (p,x)=>qm(x,Q(p.C)),
  (p,x)=>D3_r07rail(qm(x,Q(p.C)),[[qd(x,Q(p.C)),'the current is divided by the coil, not multiplied'],[qd(Q(p.C),x),'the coil is divided by the current'],[qm(x,Q(p.C+10)),'a 10-ohm feed resistor is counted in with the coil']]));
/* axle-path: volts of the battery to the largest axle resistance that still drops the relay (10 Ω feed, 20 Ω coil, let-go 1/10 A) */
const qlt_r07rail=(a,b)=>a.p*b.q<b.p*a.q;
const AX_r07rail=(V,vc)=>{ const P=qd(qm(Q(10),vc),SB_r07rail(V,vc)); if(!(P.p>0)||!qlt_r07rail(P,Q(20))) return null; return {P,r:qd(qm(Q(20),P),SB_r07rail(Q(20),P))}; };
T('7·rail.axle','7·rail','volts','ohms','the axle-path technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<=4||qf(q.v)>60) return null; const a=AX_r07rail(q.v,Q(2)); return a&&nice(a.r)?{}:null; },
  ()=>'that is the battery of a rail circuit fed through 10 ohms to a relay coil of 20 ohms that lets go below 1/10 amp, so below 2 volts; an axle side by side with the coil drops the relay when the pair it makes leaves the coil less than that: find the largest axle resistance that still drops it, in ohms',
  (p,x)=>AX_r07rail(x,Q(2)).r,
  (p,x)=>{ const a=AX_r07rail(x,Q(2)), b=AX_r07rail(x,Q(3)); return D3_r07rail(a.r,[[a.P,'the side-by-side pair is taken as the axle itself'],[b?b.r:null,'the pull-in current of 3/20 amp is used, not the let-go current'],[qa(a.r,Q(20)),'the axle is put in a row with the coil, not beside it'],[SB_r07rail(Q(20),a.P),'the coil less the pair is taken as the axle']]); });
//@src
S('7·rail.s_batt','7·rail','volts','a battery feeding a stretch of track',()=>{ const n=pk([6,6,9,12]), w=pk(WHO); return {v:Q(n),story:w+' checks the battery feeding a stretch of track at '+AT()+': it gives '+n+' volts.'}; });

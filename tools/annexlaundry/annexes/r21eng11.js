/* 21·eng11 Why Does a Wedge Hold Itself? (engineering, rung 21). Techniques: friction-angle, self-locking, pinch, release.
   Numbers only from the page: the friction angle φ = arctan μ; a two-faced wedge holds while α ≤ 2φ, so tan α ≤ 2μ/(1 − μ²) by the
   tangent of a sum; a screw's tan λ = lead over the screw's circle (4 mm on a circle of π × 20); raising push W tan(λ + φ), lowering
   push W tan(φ − λ); efficiency tan λ ÷ tan(λ + φ); pinch angle 0.12 of a limit 0.20, so 0.6. Leads and grip shares are made-up cases
   whose angles add to exact tangents (tan λ 1/7 with μ 1/3: raising push W/2, efficiency 2/7).
   No link: the release technique is a yes or no test (does the side lie inside the friction angle?); the friction angle in degrees
   needs 180/π. */
//@nl
const W3_r21eng11=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* friction-angle: a wedge rubbing on both faces holds while α ≤ 2φ; tan 2φ = 2μ/(1 − μ²) */
nl('21·eng11.wedge',{cite:'the friction-angle technique',mk:()=>({}),
  say:(p,x,nm)=>'a wedge rubs on both its faces with a grip share of '+nm+'; give the tangent of the steepest wedge angle that holds itself, twice the friction angle, by the tangent of a sum',
  f:x=>qpos(x)&&qlt(x,Q(1))?qd(qm(Q(2),x),qsub(Q(1),qm(x,x))):null,
  w:x=>W3_r21eng11(qd(qm(Q(2),x),qsub(Q(1),qm(x,x))),[['one rubbing face is counted, as for a block on a slope',x],['the tangent is doubled, not the angle',qm(Q(2),x)],['the tangents are added with a plus below the line',qd(qm(Q(2),x),qa(Q(1),qm(x,x)))]]),
  ln:(x,p,r)=>'tan 2φ = 2 × '+qs(x)+' ÷ (1 − '+qs(x)+'²) = '+r});
/* self-locking: tan λ is the lead over the screw's circle */
nl('21·eng11.lead',{cite:'the self-locking technique',mk:()=>({c:pick([40,50,60,80,100])}),
  say:(p,x,nm)=>'a screw’s thread moves its nut '+nm+' mm a turn, and its middle circle is '+p.c+' mm round; give tan λ, the slope of one turn unrolled',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.c))?qd(x,Q(p.c)):null,
  w:(x,p)=>W3_r21eng11(qd(x,Q(p.c)),[['the circle is set over the lead',qd(Q(p.c),x)],['the lead itself is taken as the slope',x],['the circle is taken as twice as long, as if measured round both sides',qd(x,Q(2*p.c))]]),
  ln:(x,p,r)=>'tan λ = '+qs(x)+' ÷ '+p.c+' = '+r});
/* self-locking: the efficiency raising the load is tan λ over tan(λ + φ); tan λ = 1/n, each lead dealt with a grip share whose sum
   of angles has an exact tangent */
const M_r21eng11={2:Q(1,3),3:Q(1,5),4:Q(2,9),5:Q(1,8),7:Q(1,3),8:Q(1,5),12:Q(1,17)};
const ef_r21eng11=(t,m)=>qd(qm(t,qsub(Q(1),qm(t,m))),qa(t,m));
nl('21·eng11.eff',{cite:'the self-locking technique',mk:()=>({}),
  say:(p,x,nm)=>'the tangent of a screw’s lead angle is 1 over '+nm+', and its thread grips with a share of '+qs(M_r21eng11[wh(x)]||Q(1,3))+'; give its efficiency raising the load, tan λ over tan(λ + φ), using the tangent of a sum',
  f:x=>{ const n=wh(x); return n&&M_r21eng11[n]?ef_r21eng11(Q(1,n),M_r21eng11[n]):null; },
  w:x=>{ const n=wh(x), t=Q(1,n), m=M_r21eng11[n]; return W3_r21eng11(ef_r21eng11(t,m),[['the tangents are added as if tan(λ + φ) were tan λ + tan φ',qd(t,qa(t,m))],['the grip is left out, so the screw is taken as perfect',Q(1)],['tan λ itself is given as the efficiency',t],['the fraction is turned over',qd(Q(1),ef_r21eng11(t,m))]]); },
  ln:(x,p,r)=>{ const n=wh(x), m=M_r21eng11[n]; return 'tan(λ + φ) = (1/'+n+' + '+qs(m)+') ÷ (1 − 1/'+n+' × '+qs(m)+') = '+qs(qd(qa(Q(1,n),m),qsub(Q(1),qm(Q(1,n),m))))+'; η = 1/'+n+' ÷ that = '+r; }});
/* pinch: the share of the limit 2φ the chosen pinch angle uses */
nl('21·eng11.room',{cite:'the pinch technique',mk:()=>({L:pick([16,20,24,30])}),
  say:(p,x,nm)=>'a roller in a tapered pocket has a pinch angle of '+nm+' hundredths of a radian, and twice the friction angle of its surfaces is '+p.L+' hundredths; give the share of the limit the pinch angle uses',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.L))?qd(x,Q(p.L)):null,
  w:(x,p)=>W3_r21eng11(qd(x,Q(p.L)),[['the limit is set over the pinch angle',qd(Q(p.L),x)],['the pinch angle is set against the friction angle itself, not twice it',qd(x,Q(p.L,2))],['the room left is given, not the share used',qsub(Q(1),qd(x,Q(p.L)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.L+' = '+r});
sd('21·eng11.shares','21·eng11','grip shares, leads and angles',()=>pick([pick([Q(1,2),Q(1,3),Q(1,5)]),pick([2,3,4,5,7,8,12]),pick([8,10,12,15])]));
//@st
const OK_r21eng11=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={newtons:[-6,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['kilo',3],['milli',-3],['mega',6],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r21eng11=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21eng11(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* self-locking: raising, the push square to the axis is W tan(λ + φ) = W (t + μ)/(1 − tμ) */
T('21·eng11.raise','21·eng11','kilonewtons','kilonewtons','the self-locking technique',
  (q,c)=>{ const C=pk([[5,3],[7,3],[8,5],[13,4],[17,3],[12,3]].filter(([n,m])=>qf(q.v)<=1000&&OK_r21eng11(qm(q.v,qd(Q(m+n),Q(n*m-1))),'kilonewtons'))); return C?{n:C[0],m:C[1],k:qd(Q(C[1]+C[0]),Q(C[0]*C[1]-1))}:null; },
  p=>'that is the load on a screw whose lead angle has tangent 1/'+p.n+', its thread gripping with a share of 1/'+p.m+'; the push square to the axis that raises it is the load times tan(λ + φ), by the tangent of a sum: find the push in kilonewtons',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r21eng11(qm(x,p.k),'kilonewtons',[[qm(x,Q(1,p.n)),'the rubbing is left out, as for a perfect screw'],[qm(x,Q(p.n+p.m,p.n*p.m)),'the tangents are simply added'],[qm(x,qd(Q(p.n-p.m),Q(p.n*p.m+1))),'the lowering rule, tan(φ − λ), is used']]));
/* self-locking: lowering, the push needed is W tan(φ − λ) = W (μ − t)/(1 + tμ) while λ < φ */
T('21·eng11.lower','21·eng11','kilonewtons','kilonewtons','the self-locking technique',
  (q,c)=>{ const C=pk([[5,3],[7,3],[8,3],[13,3],[17,7],[18,5]].filter(([n,m])=>qf(q.v)<=1000&&OK_r21eng11(qm(q.v,qd(Q(n-m),Q(n*m+1))),'kilonewtons'))); return C?{n:C[0],m:C[1],k:qd(Q(C[0]-C[1]),Q(C[0]*C[1]+1))}:null; },
  p=>'that is the load on a screw jack whose lead angle has tangent 1/'+p.n+', its thread gripping with a share of 1/'+p.m+', so the lead angle lies inside the friction angle and the load cannot run back; to lower it, a push of the load times tan(φ − λ) must be given: find that push in kilonewtons',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r21eng11(qm(x,p.k),'kilonewtons',[[qm(x,qd(Q(p.n+p.m),Q(p.n*p.m-1))),'the raising rule, tan(λ + φ), is used'],[qm(x,Q(p.n-p.m,p.n*p.m)),'the tangents are simply taken one from the other'],[qm(x,Q(1,p.m)),'the lead is left out, as for a block on the level']]));
//@src
S('21·eng11.s_jack','21·eng11','kilonewtons','a load on a screw jack',()=>{ const n=pk([7,10,14,20,21,30,40]), w=pk(WHO); return {v:Q(n),story:w+' raises a trailer on a screw jack at '+AT()+': the jack carries '+n+' kilonewtons.'}; });

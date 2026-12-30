/* 33·chem2 Can Random Moves Measure a Molecule's World? (chemistry, rung 33). Techniques: random-parking, random-fill, flow-number,
   heat-bath, well-filling, walker.
   Numbers from the page: M(x) = 0 below 1, 1 from 1 to 2, and M(x) = 1 + (2/(x − 1))∫M over the gap shorter by one, so
   1 + 2(x − 2)/(x − 1) from 2 to 3 (car lengths are cases, gaps said in metres); a 1 litre jar whose gaps take 400 mL poured and 360 mL shaken (0.60 and 0.64); the flow number
   I = γ̇d/√(P/ρ), 0.05 for a chute (20 a second, 0.5 mm grains, 100 Pa, 2,500 kg a cubic metre); the spread share √(2/(3N));
   rescaling speeds by λ to move T toward T₀ = 300 K, T going as λ²; the curve read off a shrinking-bell bias, F ≈ −((T + ΔT)/ΔT)V;
   the box's lowest energy h²/(8mL²), going as one over the width squared. Jar sizes, grain sizes, pressures and bias heats other than
   the page's are cases. */
//@nl
const G_r33chem2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const W_r33chem2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!G_r33chem2(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const RT_r33chem2=v=>{ if(!v||!(v.p>0)) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* random-parking: the average count of cars a kerb gap between 2 and 3 car lengths ends with, M = 1 + 2(y − 2)/(y − 1) */
const M_r33chem2=y=>qa(Q(1),qd(qm(Q(2),qsub(y,Q(2))),qsub(y,Q(1))));
nl('33·chem2.park',{cite:'the random-parking technique',mk:()=>({c:pick([4,5,3,2,10,6])}),
  say:(p,x,nm)=>'cars '+p.c+' m long park at random along a kerb gap '+nm+' m long, each where a gap fits it and never moving up; the first lands evenly in the stretch one car shorter and leaves two gaps that fill on their own; give the average number of cars the gap ends with',
  f:(x,p)=>{ if(!(x.p>0)) return null; const y=qd(x,Q(p.c)); return !qlt(y,Q(2))&&qlt(y,Q(3))&&!qe(y,Q(2))?G_r33chem2(M_r33chem2(y)):null; },
  w:(x,p)=>{ const y=qd(x,Q(p.c)); return W_r33chem2(M_r33chem2(y),[['only one of the two gaps left is counted',qa(Q(1),qd(qsub(y,Q(2)),qsub(y,Q(1))))],['the first car is forgotten',qd(qm(Q(2),qsub(y,Q(2))),qsub(y,Q(1)))],['the gap is taken to fill tightly, two cars',Q(2)],['only the first car is counted',Q(1)]]); },
  ln:(x,p,r)=>{ const y=qd(x,Q(p.c)); return 'gap = '+qs(x)+' ÷ '+p.c+' = '+qs(y)+' car lengths; M = 1 + 2('+qs(y)+' − 2)/('+qs(y)+' − 1) = '+r; }});
/* flow-number: I = γ̇d/√(P/ρ), given in thousandths */
nl('33·chem2.flow',{cite:'the flow-number technique',mk:()=>pick([{d:Q(1,2),P:100,u:Q(1,5)},{d:Q(1),P:400,u:Q(2,5)},{d:Q(1,2),P:2500,u:Q(1)},{d:Q(1),P:10000,u:Q(2)}]),
  say:(p,x,nm)=>'grains '+qs(p.d)+' mm wide, 2,500 kg a cubic metre, are sheared at '+nm+' a second under a pressure of '+p.P.toLocaleString('en-US')+' Pa; give the flow number I = γ̇d/√(P/ρ), in thousandths',
  f:(x,p)=>x.p>0?G_r33chem2(qd(qm(x,p.d),p.u)):null,
  w:(x,p)=>W_r33chem2(qd(qm(x,p.d),p.u),[['the root of P/ρ is not taken',qd(qm(x,p.d),qm(p.u,p.u))],['the grain width is left out',qd(x,p.u)],['the push-in time is put on top',qm(qm(x,p.d),p.u)]]),
  ln:(x,p,r)=>'I = '+qs(x)+' × '+qs(p.d)+' mm ÷ √('+p.P+'/2500) = '+qs(x)+' × '+qs(p.d)+' ÷ '+qs(p.u)+' thousandths = '+r});
/* heat-bath: the share by which a box's energy of motion spreads in a large room, √(2/(3N)) */
nl('33·chem2.spread',{cite:'the heat-bath technique',mk:()=>({}),
  say:(p,x,nm)=>'a simulated box of '+nm+' atoms sits as if in a large room, its energy of motion a sum of three squares an atom, each worth half kT; give the share by which that energy spreads, √(2/(3N))',
  f:x=>{ const n=wh(x); if(!(n>0)) return null; const r=RT_r33chem2(qd(Q(2),Q(3*n))); return r?G_r33chem2(r):null; },
  w:x=>{ const r=RT_r33chem2(qd(Q(2),qm(Q(3),x))); return r?W_r33chem2(r,[['the root is not taken',qd(Q(2),qm(Q(3),x))],['the share is turned upside down',qd(Q(1),r)],['the spread is taken to fall as one over the count',qd(Q(1),x)]]):[]; },
  ln:(x,p,r)=>'√(2/(3 × '+qs(x)+')) = '+r});
/* heat-bath: the factor λ that rescales every speed to bring T to 300 K, T going as λ² */
nl('33·chem2.rescale',{cite:'the heat-bath technique',mk:()=>({}),
  say:(p,x,nm)=>'a simulated box reads '+nm+' K from its energy of motion; give the factor every speed is multiplied by to bring it to 300 K at once, the temperature going as the speed squared',
  f:x=>{ if(!(x.p>0)||qlt(x,Q(30))||qlt(Q(3000),x)) return null; const r=RT_r33chem2(qd(Q(300),x)); return r&&!qe(r,Q(1))?G_r33chem2(r):null; },
  w:x=>{ const r=RT_r33chem2(qd(Q(300),x)); return r?W_r33chem2(r,[['the root is not taken',qd(Q(300),x)],['the factor is turned upside down',qd(Q(1),r)],['the temperatures are taken the wrong way round and not rooted',qd(x,Q(300))]]):[]; },
  ln:(x,p,r)=>'λ = √(300 ÷ '+qs(x)+') = '+r});
/* well-filling: with shrinking bells the curve is F ≈ −((T + ΔT)/ΔT)V, so a well's depth is the bias there times (T + ΔT)/ΔT */
nl('33·chem2.tempered',{cite:'the well-filling technique',mk:()=>({d:pick([300,600,900,1500,2700])}),
  say:(p,x,nm)=>'a run at 300 K lays shrinking bells with ΔT = '+p.d.toLocaleString('en-US')+' K, and the laid bias stands '+nm+' kT higher in one well than at the barrier; give how many kT deeper the free-energy curve is there, ((T + ΔT)/ΔT) times the bias',
  f:(x,p)=>x.p>0?G_r33chem2(qm(x,Q(300+p.d,p.d))):null,
  w:(x,p)=>W_r33chem2(qm(x,Q(300+p.d,p.d)),[['the plain rule, minus the bias, is used for shrinking bells',x],['the factor is turned upside down',qm(x,Q(p.d,300+p.d))],['the 1 is left out of the factor, T/ΔT',qm(x,Q(300,p.d))]]),
  ln:(x,p,r)=>'F depth = ((300 + '+p.d+')/'+p.d+') × '+qs(x)+' = '+r});
/* walker: the lowest energy in a box goes as one over its width squared */
nl('33·chem2.box',{cite:'the walker technique',mk:()=>({k:pick([Q(2),Q(3),Q(1,2)])}),
  say:(p,x,nm)=>'walkers in a box find its lowest energy, h²/(8mL²), as '+nm+' energy units; give the lowest energy in a box '+qs(p.k)+' times as wide',
  f:(x,p)=>x.p>0?G_r33chem2(qd(x,qm(p.k,p.k))):null,
  w:(x,p)=>W_r33chem2(qd(x,qm(p.k,p.k)),[['the energy is divided by the width factor, not its square',qd(x,p.k)],['the energy is taken to grow with the square of the width',qm(x,qm(p.k,p.k))],['the energy is taken to grow with the width',qm(x,p.k)]]),
  ln:(x,p,r)=>'E goes as 1/L²: '+qs(x)+' ÷ ('+qs(p.k)+')² = '+r});
sd('33·chem2.counts','33·chem2','gap lengths, atoms, temperatures and shear rates',()=>pick([pick([Q(10),Q(11),Q(9),Q(13),Q(5),Q(25)]),pick([Q(6),Q(24),Q(54),Q(96)]),pick([Q(75),Q(1200),Q(675),Q(192),Q(108),Q(432)]),pick([Q(20),Q(10),Q(4),Q(8)])]));
//@st
const SI_r33chem2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!isFinite(v.p/v.q)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r33chem2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r33chem2(v);
const V_r33chem2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r33chem2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r33chem2=(a,b)=>qa(a,qm(b,Q(-1)));
/* random-fill: millilitres of water filling the gaps of a jar of balls to the percent of the jar the balls fill */
const FW_r33chem2=(x,J)=>V_r33chem2(SUB_r33chem2(Q(100),qd(qm(x,Q(100)),Q(J))),[[qd(qm(x,Q(100)),Q(J)),'the share the gaps take is given, not the balls'],[SUB_r33chem2(Q(100),qd(qm(x,Q(100)),Q(1000))),'the jar is taken as a litre whatever its size'],[qd(qm(SUB_r33chem2(Q(J),x),Q(100)),x),'the balls are measured against the water, not the jar'],[SUB_r33chem2(Q(J),x),'the water is taken off the jar and the millilitres left are given as the percent'],[Q(74),'the stacked share, 74 percent, is taken for any pile of equal balls']]);
T('33·chem2.fill','33·chem2','millilitres','percent','the random-fill technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const J=pk([1000,500,2000,250].filter(J=>{ const s=qd(q.v,Q(J)); if(qf(s)<1/5||qf(s)>1/2) return false; const v=SUB_r33chem2(Q(100),qd(qm(q.v,Q(100)),Q(J))); return OK_r33chem2(v)&&FW_r33chem2(q.v,J).length===3; })); return J?{J}:null; },
  p=>'that is the water poured into a jar of '+p.J.toLocaleString('en-US')+' mL full of equal balls to fill the gaps between them, so the balls fill one less the water over the jar: find the share they fill, in percent',
  (p,x)=>SUB_r33chem2(Q(100),qd(qm(x,Q(100)),Q(p.J))),
  (p,x)=>FW_r33chem2(x,p.J));
//@src
S('33·chem2.s_jar','33·chem2','millilitres','water filling the gaps in a jar of balls',()=>{ const n=pk([360,400,380,350,300]), w=pk(WHO); return {v:Q(n),story:w+' fills the gaps in a litre jar of steel balls with water at '+AT()+': it takes '+n+' millilitres.'}; });

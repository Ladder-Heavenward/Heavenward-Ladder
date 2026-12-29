/* 24·phys8 How Is the Stuff Inside a Star, Planet or Galaxy Spread Out? (physics, rung 24). Techniques: speed-to-density, squeeze-law,
   power-rule, fog-law, holding, sweep-up, birth-spread, light-profile, mass-profile, light-tally.
   Numbers only from the page: Φ = V_P² − (4/3)V_S²; K = K₀ + K₀′p gives V/V₀ = (1 + K₀′p/K₀)^(−1/K₀′), K₀ near 165 GPa and K₀′ near 5;
   the index-0 ball θ = 1 − ξ²/6; middle over mean 6 at index 1.5 and 54 at index 3; L as M³ for a steady fog figure; the held mass as
   one over the root of the outside pressure; the sweep-up rate as the mass squared; the enclosed mass Mr/(r + a) of the third fit;
   the light tally (1 − ε)E/(εc²) with ε about a tenth. Other wave speeds, stiffness rises, efficiencies and factors are made-up cases.
   No link: birth-spread (powers −1.35 and −0.35) and light-profile (b₄ ≈ 7.67) give no exact values; the soft ball and dark halo
   give shares with large denominators or logs. */
//@nl
const W_r24phys8=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r24phys8=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const SQ_r24phys8=v=>{ const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* speed-to-density: Φ from the two wave speeds */
nl('24·phys8.phi',{cite:'the speed-to-density technique',mk:()=>({s:pick([3,6])}),
  say:(p,x,nm)=>'in a layer of rock the pushing wave runs at '+nm+' km/s and the shaking wave at '+p.s+' km/s; give Φ, the pushing speed squared less four thirds of the shaking speed squared, in square kilometres a second squared',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qa(qm(x,x),qn(Q(4*p.s*p.s,3))); return OK_r24phys8(r)?r:null; },
  w:(x,p)=>W_r24phys8(qa(qm(x,x),qn(Q(4*p.s*p.s,3))),[['the four thirds are left off',qa(qm(x,x),qn(Q(p.s*p.s)))],['the shaking part is added, not taken away',qa(qm(x,x),Q(4*p.s*p.s,3))],['the shaking speed is not squared',qa(qm(x,x),qn(Q(4*p.s,3)))],['the pushing speed is not squared',qa(x,qn(Q(4*p.s*p.s,3)))]]),
  ln:(x,p,r)=>'Φ = '+qs(x)+'² − 4/3 · '+p.s+'² = '+r});
/* power-rule: the index-0 ball, θ = 1 − ξ²/6 inside its edge at √6 */
nl('24·phys8.ball',{cite:'the power-rule technique',mk:()=>({}),
  say:(p,x,nm)=>'a power-rule ball of index 0 has θ = 1 − ξ²/6, its density share of the middle’s; give θ at ξ = '+nm+', inside the edge',
  f:x=>{ if(!(x.p>0)) return null; const r=qa(Q(1),qn(qd(qm(x,x),Q(6)))); return OK_r24phys8(r)?r:null; },
  w:x=>W_r24phys8(qa(Q(1),qn(qd(qm(x,x),Q(6)))),[['ξ is not squared',qa(Q(1),qn(qd(x,Q(6))))],['the fall is given, not what is left',qd(qm(x,x),Q(6))],['the 6 is read as 3',qa(Q(1),qn(qd(qm(x,x),Q(3))))],['the 6 is read as 12',qa(Q(1),qn(qd(qm(x,x),Q(12))))]]),
  ln:(x,p,r)=>'θ = 1 − '+qs(x)+'²/6 = '+r});
/* power-rule: the middle density from the mean, 6 times at index 1.5 and 54 times at index 3 */
nl('24·phys8.middle',{cite:'the power-rule technique',mk:()=>pick([{n:'3',k:54,o:6},{n:'1.5',k:6,o:54}]),
  say:(p,x,nm)=>'a power-rule ball of index '+p.n+' has a mean density of '+nm+' tonnes a cubic metre, and the stepped answer puts its middle at '+p.k+' times the mean; give the middle density in tonnes a cubic metre',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(x,Q(p.k)); return OK_r24phys8(r)?r:null; },
  w:(x,p)=>W_r24phys8(qm(x,Q(p.k)),[['the ball is taken to be even, its middle the mean',x],['the mean is divided by the factor',qd(x,Q(p.k))],['the factor of the other index is used',qm(x,Q(p.o))],['the factor is added, not multiplied',qa(x,Q(p.k))]]),
  ln:(x,p,r)=>'middle = '+p.k+' × '+qs(x)+' = '+r});
/* fog-law: a steady fog figure gives L as M³ */
nl('24·phys8.fog',{cite:'the fog-law technique',mk:()=>({}),
  say:(p,x,nm)=>'a heavy star fogged by torn electrons alone, a steady fog figure, has '+nm+' times the mass of another of the same pattern; give how many times as bright it is',
  f:x=>{ if(!(x.p>0)) return null; const r=qm(x,qm(x,x)); return OK_r24phys8(r)?r:null; },
  w:x=>W_r24phys8(qm(x,qm(x,x)),[['twice the mass is taken as twice the light',x],['the mass is squared, not cubed',qm(x,x)],['the power 3 multiplies instead of raising',qm(x,Q(3))],['the power is taken as 4',qm(qm(x,x),qm(x,x))]]),
  ln:(x,p,r)=>'L ∝ M³: '+qs(x)+'³ = '+r});
/* holding: the heaviest held cloud goes as one over the root of the outside pressure */
nl('24·phys8.hold',{cite:'the holding technique',mk:()=>({}),
  say:(p,x,nm)=>'a cold cloud at one warmth is pressed at its edge by an outside pressure '+nm+' times as great as before; give by what factor the heaviest mass that can stand changes',
  f:x=>{ if(!(x.p>0)) return null; const s=SQ_r24phys8(x); if(!s||qe(s,Q(1))) return null; const r=qd(Q(1),s); return OK_r24phys8(r)?r:null; },
  w:x=>{ const s=SQ_r24phys8(x); return s?W_r24phys8(qd(Q(1),s),[['more pressure is taken to hold a heavier cloud',s],['the root is left off',qd(Q(1),x)],['the factor of the pressure is used as it is',x],['the held mass is taken as one over the pressure squared',qd(Q(1),qm(x,x))]]):[]; },
  ln:(x,p,r)=>'M_max ∝ p_out^(−1/2): 1/√('+qs(x)+') = '+r});
/* sweep-up: the rate goes as the mass squared */
nl('24·phys8.sweep',{cite:'the sweep-up technique',mk:()=>({}),
  say:(p,x,nm)=>'a heavy body resting in thin gas has '+nm+' times the mass of another in the same gas; the capture radius 2GM/c² grows with the mass and the inflow is that area times density times speed: give how many times the gas it takes in',
  f:x=>{ if(!(x.p>0)||qe(x,Q(1))) return null; const r=qm(x,x); return OK_r24phys8(r)?r:null; },
  w:x=>W_r24phys8(qm(x,x),[['the rate is taken to grow as the radius alone',x],['the area is taken as the radius cubed',qm(x,qm(x,x))],['the square doubles instead of squaring',qm(x,Q(2))],['the square root is taken',SQ_r24phys8(x)]]),
  ln:(x,p,r)=>'rate ∝ M²: '+qs(x)+'² = '+r});
/* mass-profile: the third fit, enclosed mass Mr/(r + a), so the share inside x = r/a is x/(1 + x) */
nl('24·phys8.inside',{cite:'the mass-profile technique',mk:()=>({}),
  say:(p,x,nm)=>'a galaxy fitted with density as 1/(x²(1 + x)²) holds a mass Mr/(r + a) inside radius r; give the share of its whole mass inside r = '+nm+' times a',
  f:x=>{ if(!(x.p>0)) return null; const r=qd(x,qa(Q(1),x)); return OK_r24phys8(r)?r:null; },
  w:x=>W_r24phys8(qd(x,qa(Q(1),x)),[['the share outside is given',qd(Q(1),qa(Q(1),x))],['the radius is squared on top',qd(qm(x,x),qa(Q(1),qm(x,x)))],['the bottom is squared, as in the density',qd(x,qm(qa(Q(1),x),qa(Q(1),x)))],['the share is taken as r over a alone, halved',qd(x,Q(2))]]),
  ln:(x,p,r)=>'m/M = x/(1 + x) = '+qs(x)+'/(1 + '+qs(x)+') = '+r});
/* light-tally: the mass left from light of mass-energy E/c², (1 − ε)/ε times it */
nl('24·phys8.tally',{cite:'the light-tally technique',mk:()=>pick([{e:10},{e:5},{e:4},{e:3}]),
  say:(p,x,nm)=>'quasars in a volume have given out light whose energy over c² is '+nm+' units of mass; of each kilogram falling in, 1/'+p.e+' leaves as light and the rest is swallowed: give the black hole mass left, in the same units',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(x,Q(p.e-1)); return OK_r24phys8(r)?r:null; },
  w:(x,p)=>W_r24phys8(qm(x,Q(p.e-1)),[['the light is divided by ε alone, counting what left as light as swallowed',qm(x,Q(p.e))],['the light is multiplied by ε',qd(x,Q(p.e))],['the light itself is taken as the mass left',x],['1 − ε is used and the division by ε is forgotten',qm(x,Q(p.e-1,p.e))]]),
  ln:(x,p,r)=>'(1 − ε)/ε · '+qs(x)+' = '+(p.e-1)+' · '+qs(x)+' = '+r});
sd('24·phys8.factors','24·phys8','speeds, ratios and factors',()=>pick([1,2,3,4,9,10,11,12,Q(1,2),Q(1,4),Q(3,2)]));
//@st
const SI_r24phys8=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OKs_r24phys8=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24phys8(v);
const V_r24phys8=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OKs_r24phys8(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* squeeze-law: the stiffness at no pressure to the pressure that halves the volume, K₀(2^K₀′ − 1)/K₀′ */
T('24·phys8.squeeze','24·phys8','gigapascals','gigapascals','the squeeze-law technique',
  q=>{ const k=pk([2,3,4,5].filter(k=>qf(q.v)<=400&&OKs_r24phys8(qm(q.v,Q(Math.pow(2,k)-1,k))))); return k?{k}:null; },
  p=>'that is the squeeze stiffness of a solid at no pressure, and its stiffness rises in a straight line with pressure at '+p.k+' for each unit, so V/V₀ = (1 + '+p.k+'p/K₀) to the power −1/'+p.k+': find the pressure that squeezes it to half its volume, in gigapascals',
  (p,x)=>qm(x,Q(Math.pow(2,p.k)-1,p.k)),
  (p,x)=>V_r24phys8(qm(x,Q(Math.pow(2,p.k)-1,p.k)),[[qm(x,Q(Math.pow(2,p.k)-1)),'the division by the rise is forgotten'],[qd(x,Q(p.k)),'the 2 is not raised to the power of the rise'],[qd(x,Q(2)),'the stiffness is taken as fixed and half of it used'],[x,'the stiffness itself is taken as the pressure']]));
//@src
S('24·phys8.s_solid','24·phys8','gigapascals','a solid’s stiffness at no pressure',()=>{ const n=pk([100,120,160,165,200]), w=pk(WHO); return {v:Q(n),story:w+' fits a squeeze law to diamond-press readings at '+AT()+': the solid’s squeeze stiffness at no pressure is '+n+' gigapascals.'}; });

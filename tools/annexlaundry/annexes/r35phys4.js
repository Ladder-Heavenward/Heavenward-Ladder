/* 35·phys4 How Do Molecules Show Their Bonds in a Spectrum? (quantum, rung 35). Techniques: frozen-nuclei, step-plot, listening,
   best-tip, neighbour-lift.
   Numbers from the page: the turning step goes as 1/μ, μ doubles from H₂ to D₂ (and a proton with a deuteron has μ 4/3 of H₂'s);
   steps shrinking by a fixed amount add to the area under the step plot (HCl: 28 steps, 41 500 cm⁻¹); the heat depth √(D/(πf)),
   a hundred times faster chopping ten times shallower, light taken in at depth x heard late by x/μ radians; the best tip
   cos θ = E = e^(−TR/T₁), signal (1 − E)M₀ at a quarter turn and √((1 − E)/(1 + E))M₀ at the best tip; the lift I/I₀ = 1 + (σ/ρ)(S₀/I₀),
   σ/ρ at most a half for two protons. The values of E (3/5, 5/13, 7/25) are cases chosen so the root comes out exact.
   No station for the step plot or the frozen-nuclei steps: their amounts are in cm⁻¹ and kJ/mol, which have no ways in and out. */
//@nl
const W_r35phys4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r35phys4=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* frozen-nuclei: the same bond curve, the turning step as 1/μ */
nl('35·phys4.iso',{cite:'the frozen-nuclei technique',mk:()=>pick([{k:Q(2),s:'two deuterons in place of two protons'},{k:Q(4,3),s:'a proton and a deuteron in place of two protons'}]),
  say:(p,x,nm)=>'a hydrogen molecule’s turning step is '+nm+' thousandths of an electronvolt; the molecule is made with '+p.s+', so the electrons see the same charges and the bond curve is the same, and the paired mass μ is '+qs(p.k)+' times as large: give the new turning step in thousandths of an electronvolt',
  f:(x,p)=>x.p>0?G_r35phys4(qd(x,p.k)):null,
  w:(x,p)=>W_r35phys4(qd(x,p.k),[['the heavier mass is taken to turn faster',qm(x,p.k)],['μ is squared, as if the turning step went as 1/μ²',qd(x,qm(p.k,p.k))],['the heavier isotope is given a new bond curve, the step left as it was',x]]),
  ln:(x,p,r)=>'turning step ∝ 1/μ: '+qs(x)+' ÷ '+qs(p.k)+' = '+r});
/* step-plot: steps shrinking by one unit a rung from a first step of n units add to n(n + 1)/2 */
nl('35·phys4.steps',{cite:'the step-plot technique',mk:()=>({}),
  say:(p,x,nm)=>'a molecule’s shaking ladder has a first step of '+nm+' units, and each step up is one unit less than the one below, down to the last step above 0; give the energy, in the same units, to break the bond from the bottom rung',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=44?Q(n*(n+1)/2):null; },
  w:x=>{ const n=wh(x); return W_r35phys4(Q(n*(n+1)/2),[['the first step is multiplied by the number of rungs',Q(n*n)],['the doubled sum is not halved',Q(n*(n+1))],['the last step is left out',Q(n*(n-1)/2)]]); },
  ln:(x,p,r)=>qs(x)+' + '+(wh(x)-1)+' + … + 1 = '+qs(x)+' · '+(wh(x)+1)+' ÷ 2 = '+r});
/* best-tip: at cos θ = E the signal per pulse is √((1 − E)/(1 + E)) times the resting line-up */
nl('35·phys4.tip',{cite:'the best-tip technique',mk:()=>pick([{E:Q(3,5),s:Q(1,2)},{E:Q(5,13),s:Q(2,3)},{E:Q(7,25),s:Q(3,4)}]),
  say:(p,x,nm)=>'nuclei with a resting line-up of '+nm+' units are pulsed again and again, and what is left of a gap after each pulse is E = e^(−TR/T₁) = '+qs(p.E)+'; give the signal per pulse, in the same units, when each pulse tips them by the best tip',
  f:(x,p)=>x.p>0?G_r35phys4(qm(x,p.s)):null,
  w:(x,p)=>W_r35phys4(qm(x,p.s),[['a full quarter turn is used, giving (1 − E)M₀',qm(x,qa(Q(1),qn(p.E)))],['the cosine of the tip, E, is given as the signal',qm(x,p.E)],['the root is forgotten',qm(x,qd(qa(Q(1),qn(p.E)),qa(Q(1),p.E)))]]),
  ln:(x,p,r)=>'√((1 − '+qs(p.E)+')/(1 + '+qs(p.E)+')) · '+qs(x)+' = '+qs(p.s)+' · '+qs(x)+' = '+r});
/* neighbour-lift: holding S at 0, I/I₀ = 1 + (σ/ρ)(S₀/I₀) */
nl('35·phys4.lift',{cite:'the neighbour-lift technique',mk:()=>({r:pick([Q(1,2),Q(1,3),Q(1,4),Q(1,5)])}),
  say:(p,x,nm)=>'two spins relax through each other with σ/ρ = '+qs(p.r)+', and the held kind lines up '+nm+' times as strongly as the watched kind; the held kind is kept at 0: give the watched kind’s line-up as a multiple of its resting size',
  f:(x,p)=>x.p>0?G_r35phys4(qa(Q(1),qm(x,p.r))):null,
  w:(x,p)=>W_r35phys4(qa(Q(1),qm(x,p.r)),[['the resting size is left out, the gain alone given',qm(x,p.r)],['σ/ρ is left out',qa(Q(1),x)],['σ/ρ is turned over',qa(Q(1),qd(x,p.r))],['holding a spin at 0 is taken to take signal away',qa(Q(1),qn(qm(x,p.r)))]]),
  ln:(x,p,r)=>'I/I₀ = 1 + '+qs(p.r)+' · '+qs(x)+' = '+r});
sd('35·phys4.counts','35·phys4','steps, line-ups and strengths',()=>pick([1,2,3,4,5,6,8,10,12,15,20,24,28]));
//@st
const D_r35phys4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const OK_r35phys4=(r,ws)=>nice(r)&&D_r35phys4(r)&&ws.length===3&&ws.every(w=>nice(w)&&D_r35phys4(w)&&!qe(w,r))&&!qe(ws[0],ws[1])&&!qe(ws[0],ws[2])&&!qe(ws[1],ws[2]);
/* listening: the heat depth √(D/(πf)); chopping k² times as fast gives 1/k the depth */
const W_r35phys4_depth=(p,x)=>[[qd(x,Q(p.k*p.k)),'the root is forgotten, the depth taken to go as 1/f'],[qm(x,Q(p.k)),'faster chopping is taken to hear deeper'],[qd(x,Q(2*p.k)),'the depth is halved again, as if the heat went in and out']];
T('35·phys4.depth','35·phys4','micrometres','micrometres','the listening technique',
  q=>{ const k=pk([2,3,10].filter(k=>OK_r35phys4(qd(q.v,Q(k)),W_r35phys4_depth({k},q.v).map(a=>a[0])))); return k?{k}:null; },
  p=>'that is the heat depth √(D/(πf)) of a sample in a sealed cell, under light chopped at some rate; the light is chopped '+(p.k*p.k)+' times as fast: find the new heat depth in micrometres',
  (p,x)=>qd(x,Q(p.k)), W_r35phys4_depth);
/* listening: light taken in at depth x is heard late by x/μ radians */
const W_r35phys4_lag=(p,x)=>[[qd(qm(x,Q(2)),Q(p.m)),'the lag is doubled, as if the sound went back down and up'],[qd(Q(p.m),x),'the depth and the heat depth are swapped'],[qd(x,Q(2*p.m)),'the lag is halved']];
T('35·phys4.lag','35·phys4','micrometres','radians','the listening technique',
  q=>{ const m=pk([5,8,10,20,25,50].filter(m=>qf(q.v)<=4*m&&OK_r35phys4(qd(q.v,Q(m)),W_r35phys4_lag({m},q.v).map(a=>a[0])))); return m?{m}:null; },
  p=>'that is the depth below the surface at which a powder takes in chopped light, and at this chopping rate its heat depth is '+p.m+' μm; light taken in at depth x is heard late by x over the heat depth: find the lag in radians',
  (p,x)=>qd(x,Q(p.m)), W_r35phys4_lag);
//@src
S('35·phys4.s_depth','35·phys4','micrometres','a heat depth in a cell',()=>{ const n=pk([20,40,56,60,90]), w=pk(WHO); return {v:Q(n),story:w+' chops a light beam onto a plastic in a sealed cell at '+AT()+' and works out its heat depth: '+n+' μm.'}; });

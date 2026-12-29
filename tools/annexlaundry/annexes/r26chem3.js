/* 26·chem3 Why Do Tiny Particles Clump or Keep Apart? (chemistry, rung 26). Techniques: pair-sum, curved-surface, charged-wall,
   warmth-distance, crowd-push, liquid-metal, uneven-field, deposition. Numbers only from the page: wall energy −A/(12πD²), so as
   1/D²; combined radius R₁R₂/(R₁ + R₂); the warmth distance 0.71 nm in water and about 28 nm in an oil, as 1/ε_r and four times
   longer for charges of two each; the crowd push at contact −φ(6R + 4r)/(4r) kT with a tenth of the space (7.6 kT at R = 50r);
   C = 0.2 F/m² with σ = C(E − E_z) and the pull lower by ½C(E − E_z)²; the fast-swing lean (ε_p − ε_m)/(ε_p + 2ε_m); settling
   as d² and wandering as 1/d. Other radii, gaps, shares and stores are made-up cases.
   No link: the charged-wall technique runs on tanh and e^(−κx), which give no exact values; the deposition floor d³ = b/(2a)
   needs a cube root of the page's measured constants. */
//@nl
const W_r26chem3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r26chem3=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* curved-surface: the combined radius R₁R₂/(R₁ + R₂) of two balls */
nl('26·chem3.radius',{cite:'the curved-surface technique',mk:()=>({R:pick([Q(1,2),Q(1),Q(2),Q(3)])}),
  say:(p,x,nm)=>'a ball of radius '+nm+' µm nears a ball of radius '+qs(p.R)+' µm across a gap small beside both; give their combined radius in micrometres, the one that sets the force between them',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(qm(x,p.R),qa(x,p.R)); return OK_r26chem3(r)?r:null; },
  w:(x,p)=>W_r26chem3(qd(qm(x,p.R),qa(x,p.R)),[['the radii are added',qa(x,p.R)],['the radii are multiplied and not divided by their sum',qm(x,p.R)],['the radii are averaged',qd(qa(x,p.R),Q(2))]]),
  ln:(x,p,r)=>'R_e = R₁R₂/(R₁ + R₂) = '+qs(x)+' × '+qs(p.R)+' ÷ ('+qs(x)+' + '+qs(p.R)+') = '+r});
/* pair-sum: the pull energy per area of two walls goes as 1/D² */
nl('26·chem3.walls',{cite:'the pair-sum technique',mk:()=>({k:pick([2,3,Q(1,2)])}),
  say:(p,x,nm)=>'two flat walls pull with an energy of '+nm+' millijoules for each square metre at some gap; give that energy, in millijoules a square metre, at '+(p.k===2?'twice':p.k===3?'three times':'half')+' the gap',
  f:(x,p)=>{ if(!(x.p>0)) return null; const k=Q(p.k), r=qd(x,qm(k,k)); return OK_r26chem3(r)?r:null; },
  w:(x,p)=>{ const k=Q(p.k); return W_r26chem3(qd(x,qm(k,k)),[['the energy is taken to fall as the gap itself',qd(x,k)],['the walls are taken to fall off as one pair of atoms, the gap to the sixth',qd(x,qpow(k,6))],['the law for one atom near a wall, the gap cubed, is used',qd(x,qpow(k,3))]]); },
  ln:(x,p,r)=>'W ∝ 1/D²: '+qs(x)+' ÷ ('+qs(Q(p.k))+')² = '+r});
/* crowd-push: the depth at contact, φ(6R + 4r)/(4r) warmths, for big balls R = x small-coil radii */
nl('26·chem3.crowd',{cite:'the crowd-push technique',mk:()=>pick([{f:Q(1,10),s:'a tenth'},{f:Q(1,5),s:'a fifth'},{f:Q(1,4),s:'a quarter'}]),
  say:(p,x,nm)=>'big balls '+nm+' times the radius of the small coils around them, which fill '+p.s+' of the space, touch; give the depth of the crowd push between them, in warmths kT',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(p.f,qd(qa(qm(Q(6),x),Q(4)),Q(4))); return OK_r26chem3(r)?r:null; },
  w:(x,p)=>W_r26chem3(qm(p.f,qd(qa(qm(Q(6),x),Q(4)),Q(4))),[['the 4r on top is left out',qm(p.f,qd(qm(Q(6),x),Q(4)))],['the share filled is left out',qd(qa(qm(Q(6),x),Q(4)),Q(4))],['the 4 below is left out',qm(p.f,qa(qm(Q(6),x),Q(4)))]]),
  ln:(x,p,r)=>'φ(6R + 4r)/(4r) = '+qs(p.f)+' × (6 × '+qs(x)+' + 4)/4 = '+r});
/* liquid-metal: the pull lower by ½C(E − E_z)² */
nl('26·chem3.drop',{cite:'the liquid-metal technique',mk:()=>({C:pick([Q(1,5),Q(1,10),Q(2,5),Q(1,2)])}),
  say:(p,x,nm)=>'a liquid metal surface of capacity '+qs(p.C)+' farads a square metre is held '+nm+' volts from its no-charge voltage, its pull a parabola in the voltage; give how far its pull lies below the top, in newtons a metre',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(qd(p.C,Q(2)),qm(x,x)); return OK_r26chem3(r)?r:null; },
  w:(x,p)=>W_r26chem3(qm(qd(p.C,Q(2)),qm(x,x)),[['the charge C(E − E_z) is given, not the fall in pull',qm(p.C,x)],['the half is left out',qm(p.C,qm(x,x))],['the voltage is not squared',qm(qd(p.C,Q(2)),x)]]),
  ln:(x,p,r)=>'½C(E − E_z)² = ½ × '+qs(p.C)+' × '+qs(x)+'² = '+r});
/* uneven-field: the lean at fast swings, (ε_p − ε_m)/(ε_p + 2ε_m), for a bead x times as ready to store as the liquid */
nl('26·chem3.lean',{cite:'the uneven-field technique',mk:()=>({}),
  say:(p,x,nm)=>'at fast swings a bead stores charge '+nm+' times as readily as the liquid around it; give the real part of its lean, which says how hard it is drawn to strong field',
  f:x=>{ if(!(x.p>x.q)) return null; const r=qd(qsub(x,Q(1)),qa(x,Q(2))); return OK_r26chem3(r)?r:null; },
  w:x=>W_r26chem3(qd(qsub(x,Q(1)),qa(x,Q(2))),[['the 2 below is put on the bead, not the liquid',qd(qsub(x,Q(1)),qa(qm(Q(2),x),Q(1)))],['the 2 below is left out',qd(qsub(x,Q(1)),qa(x,Q(1)))],['the bead’s store alone is put on top',qd(x,qa(x,Q(2)))]]),
  ln:(x,p,r)=>'K = (ε_p − ε_m)/(ε_p + 2ε_m) = ('+qs(x)+' − 1)/('+qs(x)+' + 2) = '+r});
/* deposition: settling goes as d², wandering as 1/d */
nl('26·chem3.grain',{cite:'the deposition technique',mk:()=>pick([{s:1,k:2,w:'settling'},{s:1,k:3,w:'settling'},{s:0,k:2,w:'wandering'},{s:0,k:4,w:'wandering'}]),
  say:(p,x,nm)=>'a grain in still air leaves it by '+p.w+' at '+nm+' micrometres a second; give the '+p.w+' speed, in micrometres a second, of a grain of the same stuff '+p.k+' times as wide',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=p.s?qm(x,Q(p.k*p.k)):qd(x,Q(p.k)); return OK_r26chem3(r)?r:null; },
  w:(x,p)=>W_r26chem3(p.s?qm(x,Q(p.k*p.k)):qd(x,Q(p.k)),p.s?[['the speed is taken to grow as the width',qm(x,Q(p.k))],['the speed is taken to fall as for wandering',qd(x,Q(p.k))],['the width is cubed, as for the mass',qm(x,Q(p.k*p.k*p.k))]]:[['the speed is taken to grow with the width, as settling does',qm(x,Q(p.k*p.k))],['the speed is divided by the width squared',qd(x,Q(p.k*p.k))],['the width is taken to make no difference',x]]),
  ln:(x,p,r)=>(p.s?'settling ∝ d²: '+qs(x)+' × '+p.k+'²':'wandering ∝ 1/d: '+qs(x)+' ÷ '+p.k)+' = '+r});
sd('26·chem3.amounts','26·chem3','radii, ratios and speeds',()=>pick([pick([1,2,3,4,6]),pick([10,20,30,50]),pick([Q(1,2),Q(3,2),Q(5,2)]),pick([4,10,13,25,40])]));
//@st
const SI_r26chem3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OKS_r26chem3=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r26chem3(v);
const V_r26chem3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OKS_r26chem3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r26chem3=v=>v.p/v.q;
/* warmth-distance: nanometres for single charges to nanometres for charges z₁ and z₂, ℓ times z₁z₂ */
const ZZ_r26chem3=[[2,2],[2,1],[3,1]];
const ZW_r26chem3=(x,a,b)=>V_r26chem3(qm(x,Q(a*b)),[[qm(x,Q(a+b)),'the charges are added, not multiplied'],[qm(x,Q(a*a*b*b)),'the product of the charges is squared'],[qd(x,Q(a*b)),'a stronger pull is taken to shorten the distance']]);
T('26·chem3.ions','26·chem3','nanometres','nanometres','the warmth-distance technique',
  q=>{ if(F_r26chem3(q.v)>100) return null; const z=pk(ZZ_r26chem3.filter(([a,b])=>OKS_r26chem3(qm(q.v,Q(a*b)))&&ZW_r26chem3(q.v,a,b).length===3)); return z?{a:z[0],b:z[1]}:null; },
  p=>'that is the warmth distance of two single charges in a liquid, where their pull falls to one warmth kT; the pull grows with the product of the charges, so for ions of charge '+p.a+' and '+p.b+' the distance grows by the same factor: find it in nanometres',
  (p,x)=>qm(x,Q(p.a*p.b)),
  (p,x)=>ZW_r26chem3(x,p.a,p.b));
/* warmth-distance: nanometres in one liquid to nanometres in a liquid whose ε_r is a k-th as great, ℓ as 1/ε_r */
const EK_r26chem3=[2,4,5,10];
const EW_r26chem3=(x,k)=>V_r26chem3(qm(x,Q(k)),[[qd(x,Q(k)),'the distance is taken to shrink with ε_r'],[qm(x,Q(k*k)),'ε_r is squared'],[x,'the liquid is taken to make no difference']]);
T('26·chem3.liquid','26·chem3','nanometres','nanometres','the warmth-distance technique',
  q=>{ if(F_r26chem3(q.v)>40) return null; const k=pk(EK_r26chem3.filter(k=>OKS_r26chem3(qm(q.v,Q(k)))&&F_r26chem3(qm(q.v,Q(k)))<=200&&EW_r26chem3(q.v,k).length===3)); return k?{k}:null; },
  p=>'that is the warmth distance of single charges in one liquid, e²/(4πε₀ε_r kT); a second liquid at the same warmth has ε_r '+p.k+' times smaller: find the warmth distance in it, in nanometres',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>EW_r26chem3(x,p.k));
//@src
S('26·chem3.s_ell','26·chem3','nanometres','single charges in a test liquid',()=>{ const n=pk([2,3,4,5,7,10,14]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' that two single charges in a test liquid pull with one warmth at '+n+' nanometres apart.'}; });

/* 28·strc How Do Rubbery Materials Stretch and Creep? (structural engineering, rung 28). Techniques: branch, three-part, clamp,
   stretch-energy, peak-pressure.
   Numbers from the page: the packed share w = ρ_s(ρ − ρ_j)/(ρ(ρ_s − ρ_j)), the density lever (ρ − ρ_j)/(ρ_s − ρ_j) warned against;
   E∞ = 1.0 and E₁ = 0.5 thousand megapascals, at once σ₀/(E∞ + E₁), at last σ₀/E∞, creep time τ(E∞ + E₁)/E∞ (1 hour to 1.5);
   clamp floor F₀(1/k_b + 1/k₀)/(1/k_b + 1/k∞), k_b = k₀ = 4, k∞ = 1 giving 0.4 and k_b = 1 giving 0.63 (5/8); f = G(λ − 1/λ²),
   G = 0.4 MPa at λ = 2 giving 0.7 MPa; small-stretch stiffness 3G. The branch link's stack and jumble densities 1 and 4/5 are a
   made-up plastic (polyethylene's 1.00 and 0.855 do not give whole shares); other stiffnesses and stretches are cases.
   No link: the balloon's peak stands at λ⁶ = 7, a sixth root, and its pressure (2Gt₀/r₀)(1/λ − 1/λ⁷) at round stretches needs more
   figures than a card can show; the flowing gasket's clamp falls as an exponential. */
//@nl
const W_r28strc=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* branch: packed share from the density, stacks 1 and jumble 4/5 grams a cubic centimetre, w = (5ρ − 4)/ρ */
nl('28·strc.packed',{cite:'the branch technique',mk:()=>({}),
  say:(p,x,nm)=>'a made-up plastic has stacks of 1 gram a cubic centimetre and a jumble of 4/5, and a sample weighs '+nm+' grams a cubic centimetre; volumes of a gram add: give its packed share',
  f:x=>{ if(!(x.p>0)||!(5*x.p>4*x.q)||!(x.p<x.q)) return null; const r=qd(qa(qm(Q(5),x),Q(-4)),x); return r.q<=12&&r.p<=999?r:null; },
  w:x=>W_r28strc(qd(qa(qm(Q(5),x),Q(-4)),x),[['the lever is put on the densities, not on the volume of a gram',qa(qm(Q(5),x),Q(-4))],['the jumble’s share is given',qd(qa(Q(4),qm(Q(-4),x)),x)],['the density itself is read as the share',x]]),
  ln:(x,p,r)=>'w = ρ_s(ρ − ρ_j)/(ρ(ρ_s − ρ_j)) = ('+qs(x)+' − 4/5)/('+qs(x)+' · 1/5) = '+r});
sd('28·strc.dens','28·strc','densities of a made-up plastic',()=>pick([Q(24,25),Q(9,10),Q(22,25),Q(19,20),Q(21,25)]));
//@st
const F_r28strc=v=>v.p/v.q;
const SI_r28strc=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||F_r28strc(v)>99999) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r28strc=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!SI_r28strc(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const CS_r28strc=[[Q(1),Q(1,2)],[Q(2),Q(1)],[Q(1),Q(1)],[Q(3),Q(1)],[Q(2),Q(3)]];
/* three-part: creep runs slower than relaxation by (E∞ + E₁)/E∞ */
const WC_r28strc=(x,a,b)=>V_r28strc(qm(x,qd(qa(a,b),a)),[[x,'creep is taken to run as fast as relaxation'],[qm(x,qd(a,qa(a,b))),'the factor is used the wrong way up, as if creep were faster'],[qm(x,qd(qa(a,b),b)),'E₁ is put below instead of E∞']]);
T('28·strc.creep','28·strc','hours','hours','the three-part technique',
  q=>{ const v=F_r28strc(q.v); if(v<=0||v>1000) return null; const c=pk(CS_r28strc.filter(([a,b])=>SI_r28strc(qm(q.v,qd(qa(a,b),a)))&&WC_r28strc(q.v,a,b).length===3)); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the time a plastic takes to relax under a held stretch, η/E₁, built as a spring E∞ = '+qs(p.a)+' beside a spring E₁ = '+qs(p.b)+' and damper in a row, both in thousands of megapascals: find the time it takes to creep under a held pull, in hours',
  (p,x)=>qm(x,qd(qa(p.a,p.b),p.a)),
  (p,x)=>WC_r28strc(x,p.a,p.b));
/* three-part: a held pull stretches it at once by σ₀/(E∞ + E₁) and at last by σ₀/E∞, as a percent */
const WS_r28strc=(x,e,o)=>{ const r=qd(x,qm(Q(10),e)); return V_r28strc(r,[[qd(x,qm(Q(10),o)),o===e?'':'the other end of the creep is given'],[qd(x,qm(Q(1000),e)),'the stretch is not turned into a percent'],[qd(x,e),'the thousands of megapascals are read as megapascals and turned into a percent'],[qm(x,qm(Q(10),e)),'the pull is multiplied by the stiffness']]); };
T('28·strc.stretch','28·strc','megapascals','percent','the three-part technique',
  q=>{ const v=F_r28strc(q.v); if(v<=0||v>200) return null; const c=pk(CS_r28strc.flatMap(([a,b])=>[[a,b,1],[a,b,0]]).filter(([a,b,n])=>{ const e=n?qa(a,b):a, o=n?a:qa(a,b); return SI_r28strc(qd(q.v,qm(Q(10),e)))&&WS_r28strc(q.v,e,o).length===3; })); return c?{a:c[0],b:c[1],n:c[2]}:null; },
  p=>'that is a pull held on a plastic line built as a spring E∞ = '+qs(p.a)+' beside a spring E₁ = '+qs(p.b)+' and damper in a row, in thousands of megapascals; '+(p.n?'at once the damper has not moved, so both springs share the pull: find the stretch at once, as a percent':'at last the damper has let the row’s spring go slack: find the stretch it creeps to, as a percent'),
  (p,x)=>qd(x,qm(Q(10),p.n?qa(p.a,p.b):p.a)),
  (p,x)=>WS_r28strc(x,p.n?qa(p.a,p.b):p.a,p.n?p.a:qa(p.a,p.b)));
/* clamp: a bolt in a row with a gasket that relaxes from k₀ to k∞ keeps F₀(1/k_b + 1/k₀)/(1/k_b + 1/k∞) */
const KC_r28strc=[[4,4,1],[1,4,1],[2,4,1],[4,4,2],[2,2,1]];
const FC_r28strc=(b,o,f)=>qd(qa(Q(1,b),Q(1,o)),qa(Q(1,b),Q(1,f)));
const WK_r28strc=(x,b,o,f)=>V_r28strc(qm(x,FC_r28strc(b,o,f)),[[qm(x,Q(f,o)),'the bolt is left out, as if the gasket alone set the clamp'],[qm(x,qd(qa(Q(1,b),Q(1,f)),qa(Q(1,b),Q(1,o)))),'the ratio is turned upside down'],[qm(x,qa(Q(1),qn(FC_r28strc(b,o,f)))),'the force lost is given, not the force kept'],[x,'the bolts have not moved, so the clamp is taken to hold']]);
T('28·strc.clamp','28·strc','kilonewtons','kilonewtons','the clamp technique',
  q=>{ const v=F_r28strc(q.v); if(v<=0||v>2000) return null; const c=pk(KC_r28strc.filter(([b,o,f])=>SI_r28strc(qm(q.v,FC_r28strc(b,o,f)))&&WK_r28strc(q.v,b,o,f).length===3)); return c?{b:c[0],o:c[1],f:c[2]}:null; },
  p=>'that is the clamp force of a bolt, '+p.b+' kN a mm stiff, tightened on a gasket that is '+p.o+' kN a mm stiff at once and relaxes to '+p.f+' kN a mm, the total length held: find the clamp force left at last, in kilonewtons',
  (p,x)=>qm(x,FC_r28strc(p.b,p.o,p.f)),
  (p,x)=>WK_r28strc(x,p.b,p.o,p.f));
/* stretch-energy: the pull per first area in a pull test, f = G(λ − 1/λ²) */
const WP_r28strc=(x,l)=>V_r28strc(qm(x,qa(Q(l),Q(-1,l*l))),[[qm(x,Q(l)),'the thinning is forgotten, so f = Gλ'],[qm(x,qa(Q(l),Q(-1,l))),'the thinning is taken as 1/λ, not 1/λ²'],[qm(x,Q(3*(l-1))),'the small-stretch stiffness 3G is used at a large stretch'],[qm(x,qa(Q(l*l),Q(-1,l))),'the energy’s λ² is used, not its slope']]);
T('28·strc.pull','28·strc','megapascals','megapascals','the stretch-energy technique',
  q=>{ const v=F_r28strc(q.v); if(v<=0||v>50) return null; const l=pk([2,3].filter(l=>SI_r28strc(qm(q.v,qa(Q(l),Q(-1,l*l))))&&WP_r28strc(q.v,l).length===3)); return l?{l}:null; },
  p=>'that is a rubber’s shear stiffness G, its stored energy (G/2)(λ₁² + λ₂² + λ₃² − 3) with its volume kept, and a band of it is pulled to '+p.l+' times its length: find the pull per first area, the slope of the energy along the stretch, in megapascals',
  (p,x)=>qm(x,qa(Q(p.l),Q(-1,p.l*p.l))),
  (p,x)=>WP_r28strc(x,p.l));
/* stretch-energy: at small stretch the pull is about 3Ge, so the stiffness is 3G */
T('28·strc.stiff','28·strc','megapascals','megapascals','the stretch-energy technique',
  (q,c)=>{ const v=F_r28strc(q.v); return v>0&&v<=50&&SI_r28strc(qm(q.v,Q(3)))?{}:null; },
  ()=>'that is a rubber’s shear stiffness G, with pull G(λ − 1/λ²) in a pull test; at a small stretch λ = 1 + e the pull is about a fixed number of G’s times e: find the stiffness for small pulls, in megapascals',
  (p,x)=>qm(x,Q(3)),
  (p,x)=>V_r28strc(qm(x,Q(3)),[[x,'the shear stiffness is taken as the pull stiffness'],[qm(x,Q(2)),'the thinning is counted in one direction only'],[qm(x,Q(3,2)),'the energy’s half is kept in the slope'],[qm(x,Q(4)),'the 1/λ² is taken to give 3 and the λ one more']]));
//@src
S('28·strc.s_rubber','28·strc','megapascals','a rubber band’s stiffness',()=>{ const c=pk([[Q(2,5),'0.4'],[Q(1,2),'0.5'],[Q(3,5),'0.6'],[Q(1),'1'],[Q(4,5),'0.8']]), w=pk(WHO); return {v:c[0],story:w+' finds a rubber’s shear stiffness in a maker’s sheet at '+AT()+': '+c[1]+' megapascals.'}; });
S('28·strc.s_bolt','28·strc','kilonewtons','a bolted lid',()=>{ const n=pk([5,8,10,12,16,20,40]), w=pk(WHO); return {v:Q(n),story:w+' tightens a bolt on a gasketed tank lid at '+AT()+' to a clamp of '+n+' kilonewtons.'}; });

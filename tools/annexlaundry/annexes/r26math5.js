/* 26·math5 Which Special Functions Solve What Elementary Ones Cannot? (mathematics, rung 26). Techniques: product-log, log-bent,
   log-slope, short-sum, half-slope.
   The amounts with units on the page (records sorted in a second, a car's distance) come out of logs, roots and π, so no stations and no
   sources: number links only, on what the page computes exactly.
   Numbers from the page: ψ(x + 1) = ψ(x) + 1/x, so H_(x+n) − H_x is a finite sum of 1/(x + j); Σ 1/((k + a)(k + b)) = (ψ(b) − ψ(a))/(b − a),
   which is a finite sum when b − a is whole; t = x + g + ½ (x = ½, g = 5 gives t = 6); the n-fold integral sends tᵖ to
   Γ(p + 1)tᵖ⁺ⁿ/Γ(p + 1 + n), and the α-fold integral adds α to the power, the α-fold slope takes it off.
   No link: the product log's answers (11.38, 87 848) are values of W, not exact; the log-bent test reads chord slopes of logs; the
   half-integral and half-slope numbers in front carry √π. */
//@nl
const W_r26math5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r26math5=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const R_r26math5=(a,n)=>{ let s=Q(0); for(let j=0;j<n;j++) s=qa(s,qd(Q(1),qa(a,Q(j)))); return s; };
/* log-slope: Σ over k ≥ 0 of 1/((k + a)(k + a + d)) = (ψ(a + d) − ψ(a))/d = (1/a + … + 1/(a + d − 1))/d */
nl('26·math5.pair',{cite:'the log-slope technique',mk:()=>({d:pick([1,1,2,3])}),
  say:(p,x,nm)=>'the sum over every whole k from 0 of 1/((k + a)(k + a + '+p.d+')) is taken with a = '+nm+'; partial fractions make it (ψ(a + '+p.d+') − ψ(a))/'+p.d+': give the total',
  f:(x,p)=>x.p>0?G_r26math5(qd(R_r26math5(x,p.d),Q(p.d))):null,
  w:(x,p)=>{ const r=qd(R_r26math5(x,p.d),Q(p.d)); return W_r26math5(r,[['the 1 over b − a in front is left off',R_r26math5(x,p.d)],['the steps of ψ are read from a + 1, as if ψ(x + 1) − ψ(x) were 1/(x + 1)',qd(R_r26math5(qa(x,Q(1)),p.d),Q(p.d))],['only the first term, k = 0, is kept',qd(Q(1),qm(x,qa(x,Q(p.d))))],['ψ(a) − ψ(b) is taken, so the sum is turned over',qd(Q(p.d),R_r26math5(x,p.d))]]); },
  ln:(x,p,r)=>'(ψ('+qs(x)+' + '+p.d+') − ψ('+qs(x)+'))/'+p.d+' = ('+[...Array(p.d).keys()].map(j=>'1/'+qs(qa(x,Q(j)))).join(' + ')+')/'+p.d+' = '+r});
/* log-slope: H_x = ψ(x + 1) + γ, so stepping x up by n adds 1/(x + 1) + … + 1/(x + n) */
nl('26·math5.step',{cite:'the log-slope technique',mk:()=>({n:pick([1,2])}),
  say:(p,x,nm)=>'the harmonic number between the whole numbers is H_x = ψ(x + 1) + γ, and ψ(x + 1) = ψ(x) + 1/x; give H_(x + '+p.n+') − H_x for x = '+nm,
  f:(x,p)=>x.p>0?G_r26math5(R_r26math5(qa(x,Q(1)),p.n)):null,
  w:(x,p)=>{ const r=R_r26math5(qa(x,Q(1)),p.n); return W_r26math5(r,[['the steps are read from 1/x, one place early',R_r26math5(x,p.n)],['only the last step is added',qd(Q(1),qa(x,Q(p.n)))],['the whole-number gap H_n is used whatever x is',R_r26math5(Q(1),p.n)],['the first step is used for every one',qd(Q(p.n),qa(x,Q(1)))]]); },
  ln:(x,p,r)=>'H_('+qs(x)+' + '+p.n+') − H_'+qs(x)+' = '+[...Array(p.n).keys()].map(j=>'1/'+qs(qa(x,Q(j+1)))).join(' + ')+' = '+r});
/* short-sum: the power's base is shifted to t = x + g + ½ */
nl('26·math5.shift',{cite:'the short-sum technique',mk:()=>({g:pick([5,7])}),
  say:(p,x,nm)=>'the short-sum formula for Γ(x + 1) is built with g = '+p.g+' and is used at x = '+nm+'; give t, the shifted base of its power',
  f:(x,p)=>x.p>0?G_r26math5(qa(x,Q(2*p.g+1,2))):null,
  w:(x,p)=>W_r26math5(qa(x,Q(2*p.g+1,2)),[['the half is left off',qa(x,Q(p.g))],['the half is taken away, not added',qa(x,Q(2*p.g-1,2))],['x is left out, so t is read as g + ½ for every x',Q(2*p.g+1,2)],['the half is added to x but g is forgotten',qa(x,Q(1,2))]]),
  ln:(x,p,r)=>'t = x + g + ½ = '+qs(x)+' + '+p.g+' + ½ = '+r});
/* half-slope: the n-fold integral sends tᵖ to Γ(p + 1)tᵖ⁺ⁿ/Γ(p + 1 + n), the number in front 1/((p + 1)⋯(p + n)) */
nl('26·math5.fold',{cite:'the half-slope technique',mk:()=>({n:pick([1,2,3])}),
  say:(p,x,nm)=>'the weighted single integral (1/(n − 1)!)∫₀ᵗ (t − s)ⁿ⁻¹ f(s) ds is taken with n = '+p.n+' on f = tᵖ, p = '+nm+'; it gives Γ(p + 1)tᵖ⁺ⁿ/Γ(p + 1 + n): give the number in front',
  f:(x,p)=>{ if(!(x.p>0)) return null; let v=Q(1); for(let j=1;j<=p.n;j++) v=qd(v,qa(x,Q(j))); return G_r26math5(v); },
  w:(x,p)=>{ let v=Q(1); for(let j=1;j<=p.n;j++) v=qd(v,qa(x,Q(j))); return W_r26math5(v,[['only the last factor, p + n, is divided by',qd(Q(1),qa(x,Q(p.n)))],['the Γ quotient is turned over',qd(Q(1),v)],['the power p is taken as 0, so 1/n! is used',Q(1,[1,1,2,6][p.n])],['the factors are counted from p, not p + 1',(()=>{ let u=Q(1); for(let j=0;j<p.n;j++) u=qd(u,qa(x,Q(j))); return u; })()]]); },
  ln:(x,p,r)=>'Γ(p + 1)/Γ(p + 1 + '+p.n+') = 1/('+[...Array(p.n).keys()].map(j=>qs(qa(x,Q(j+1)))).join(' · ')+') = '+r});
/* half-slope: the α-fold integral raises the power by α, the α-fold slope lowers it by α */
nl('26·math5.pow',{cite:'the half-slope technique',mk:()=>({a:pick([Q(1,2),Q(3,2),Q(1,3)]),up:pick([true,false])}),
  say:(p,x,nm)=>'the '+qs(p.a)+'-fold '+(p.up?'integral':'slope')+' is taken of tᵖ with p = '+nm+'; give the power of t it leaves',
  f:(x,p)=>x.p>0?G_r26math5(p.up?qa(x,p.a):qa(x,qn(p.a))):null,
  w:(x,p)=>W_r26math5(p.up?qa(x,p.a):qa(x,qn(p.a)),[['the power is moved the wrong way',p.up?qa(x,qn(p.a)):qa(x,p.a)],['the power is multiplied by α',qm(x,p.a)],['a whole slope or integral is taken, so the power moves by 1',p.up?qa(x,Q(1)):qa(x,Q(-1))],['the power is moved by 1 − α, as if the slope’s inner integral were the answer',p.up?qa(x,qa(Q(1),qn(p.a))):qa(x,qn(qa(Q(1),qn(p.a))))]]),
  ln:(x,p,r)=>qs(x)+(p.up?' + ':' − ')+qs(p.a)+' = '+r});
sd('26·math5.powers','26·math5','powers, shifts and starting points',()=>pick([1,2,3,4,Q(1,2),Q(3,2),Q(5,2),Q(1,3),Q(2,3)]));
